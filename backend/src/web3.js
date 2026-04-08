const Web3 = require("web3");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const contractJson = require(path.join(__dirname, "../../build/contracts/EHRAccessAudit.json"));

const web3 = new Web3(process.env.RPC_URL);

// fallback fix
const networkId = process.env.NETWORK_ID || "5777";

const address = contractJson.networks[networkId].address;

const contract = new web3.eth.Contract(contractJson.abi, address);

module.exports = { web3, contract };