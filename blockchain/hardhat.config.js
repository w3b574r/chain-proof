require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

const { SEPOLIA_RPC_URL, MANUFACTURER_PRIVATE_KEY } = process.env;

if (!SEPOLIA_RPC_URL) {
  throw new Error("Missing SEPOLIA_RPC_URL in .env");
}

if (!MANUFACTURER_PRIVATE_KEY) {
  throw new Error("Missing MANUFACTURER_PRIVATE_KEY in .env");
}

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.20",
  networks: {
    sepolia: {
      url: SEPOLIA_RPC_URL,
      accounts: [MANUFACTURER_PRIVATE_KEY],
    },
  },
};