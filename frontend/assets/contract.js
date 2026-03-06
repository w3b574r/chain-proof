export const CONTRACT_ADDRESS = "0xD57790D11bc47317b8c47328C26a739882Ee158E";

export const MANUFACTURER_ADDRESS =
"0x09FF82a1A3Ae5eAb27ceD9733C90E1543Ba38C88";

export const SEPOLIA_RPC_URL =
"https://sepolia.infura.io/v3/95f8ee34668443f781def3389707f4af";

export const ABI = [

"function registerProduct(string serial,string name,string batch)",

"function verifyProduct(string serial) view returns(bool,string,string,bool,address,uint256)",

"function setProductActive(string serial,bool active)"

];