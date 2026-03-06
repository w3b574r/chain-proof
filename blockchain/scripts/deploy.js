// blockchain/scripts/deploy.js
const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying with account:", deployer.address);

  const ProductRegistry = await hre.ethers.getContractFactory("ProductRegistry");
  const productRegistry = await ProductRegistry.deploy();

  // ethers v6 style
  await productRegistry.waitForDeployment();

  const address = await productRegistry.getAddress();

  console.log("Contract deployed to:", address);
  console.log("Manufacturer address:", deployer.address);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});