import {
ABI,
CONTRACT_ADDRESS,
MANUFACTURER_ADDRESS,
SEPOLIA_RPC_URL
} from "./contract.js";

const ethersLib = window.ethers;

let provider;
let signer;

function getContract(s) {
return new ethersLib.Contract(CONTRACT_ADDRESS, ABI, s);
}

async function connectWallet(){

if(!window.ethereum)
throw new Error("MetaMask not installed");

provider = new ethersLib.BrowserProvider(window.ethereum);

const accounts = await provider.send("eth_requestAccounts",[]);

const address = ethersLib.getAddress(accounts[0]);

document.getElementById("walletAddress").textContent = address;

if(address !== ethersLib.getAddress(MANUFACTURER_ADDRESS))
document.getElementById("unauthorizedMessage").classList.remove("hidden");

signer = await provider.getSigner();

}

async function registerProduct(e){

e.preventDefault();

const registerBtn = document.getElementById("registerBtn");
const registerStatus = document.getElementById("registerStatus");
const registerError = document.getElementById("registerError");
const txHashWrap = document.getElementById("txHashWrap");
const txHash = document.getElementById("txHash");

const name = document.getElementById("productName").value;
const serial = document.getElementById("serial").value;
const batch = document.getElementById("batch").value;

const contract = getContract(signer);

registerBtn.disabled = true;
registerBtn.textContent = "Registering...";

registerError.textContent = "";
registerError.classList.add("hidden");

registerStatus.textContent = "Waiting for MetaMask confirmation...";
registerStatus.classList.remove("hidden");

txHashWrap.classList.add("hidden");
txHash.textContent = "";
txHash.removeAttribute("href");

try{

const tx = await contract.registerProduct(serial,name,batch);

registerStatus.textContent =
"Transaction submitted. Waiting for blockchain confirmation...";

txHashWrap.classList.remove("hidden");
txHash.href = "https://sepolia.etherscan.io/tx/"+tx.hash;
txHash.textContent = tx.hash;

await tx.wait();

registerStatus.textContent = "Product registered successfully.";

generateQR(serial,name);

}catch(error){

registerError.textContent = error.shortMessage || error.message || "Transaction failed.";
registerError.classList.remove("hidden");

}finally{

registerBtn.disabled = false;
registerBtn.textContent = "Register Product";

}

}

function generateQR(serial,name){

const verifyURL =
window.location.origin+"/verify.html?serial="+encodeURIComponent(serial);

document.getElementById("qrSection").style.display="block";

document.getElementById("qrBox").innerHTML="";

new QRCode(document.getElementById("qrBox"),verifyURL);

window.qrData = verifyURL;

}

function downloadQR(){

const canvas =
document.querySelector("#qrBox canvas");

const link = document.createElement("a");

link.href = canvas.toDataURL("image/png");

link.download="chain-proof-qr.png";

link.click();

}

function printQR(){

const canvas =
document.querySelector("#qrBox canvas");

const data = canvas.toDataURL("image/png");

const w = window.open("");

w.document.write(`<img src="${data}">`);

w.print();

}

async function updateStatus(e){

e.preventDefault();

const serial =
document.getElementById("statusSerial").value;

const active =
document.getElementById("statusValue").value==="true";

const contract = getContract(signer);

const tx = await contract.setProductActive(serial,active);

await tx.wait();

document.getElementById("statusResult").textContent =
"Product status updated";

document.getElementById("statusResult").classList.remove("hidden");

}

async function verifyProduct(e){

if(e) e.preventDefault();

const serial =
document.getElementById("verifySerial").value;

const provider =
new ethersLib.JsonRpcProvider(SEPOLIA_RPC_URL);

const contract =
new ethersLib.Contract(CONTRACT_ADDRESS,ABI,provider);

const result = await contract.verifyProduct(serial);

const [exists,name,batch,active,registeredBy,registeredAt] = result;

const resultBox =
document.getElementById("verifyResult");

if(!exists){

resultBox.innerHTML =
"<b>NOT AUTHENTIC</b>";

return;

}

resultBox.innerHTML = `
<b>AUTHENTIC</b><br>
Name: ${name}<br>
Batch: ${batch}<br>
Status: ${active?"Active":"Inactive"}<br>
Registered By: ${registeredBy}
`;

}

document
.getElementById("connectWalletBtn")
?.addEventListener("click",connectWallet);

document
.getElementById("registerForm")
?.addEventListener("submit",registerProduct);

document
.getElementById("verifyForm")
?.addEventListener("submit",verifyProduct);

document
.getElementById("statusForm")
?.addEventListener("submit",updateStatus);

document
.getElementById("btnDownloadQr")
?.addEventListener("click",downloadQR);

document
.getElementById("btnPrintQr")
?.addEventListener("click",printQR);

const serial =
new URLSearchParams(window.location.search).get("serial");

if(serial){

document.getElementById("verifySerial").value=serial;

verifyProduct();

}
