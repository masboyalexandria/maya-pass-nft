import { createWalletClient, createPublicClient, http, encodeDeployData } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { base } from 'viem/chains';
import fs from 'node:fs';

const art = JSON.parse(fs.readFileSync(new URL('../build/MayaPass.json', import.meta.url), 'utf8'));
let key = fs.readFileSync('/home/hatch/workspace/frantic-and-agents/elgora-evm-key.txt', 'utf8').trim();
if (!key.startsWith('0x')) key = '0x' + key;
const account = privateKeyToAccount(key);
const PAYOUT = '0xdcd738BCe2c3047D723527B98455AB731E5B7CA7';
const BASE = 'https://raw.githubusercontent.com/masboyalexandria/maya-pass-nft/main/metadata/';
const pub = createPublicClient({ chain: base, transport: http('https://mainnet.base.org') });
const wallet = createWalletClient({ account, chain: base, transport: http('https://mainnet.base.org') });

const bal = await pub.getBalance({ address: account.address });
const gasPrice = await pub.getGasPrice();
const est = await pub.estimateGas({ account, data: encodeDeployData({ abi: art.abi, bytecode: art.bytecode, args: [PAYOUT, BASE] }) });
console.log('deployer', account.address, 'balance wei', bal.toString(), 'gasPrice wei', gasPrice.toString(), 'estGas', est.toString(), 'estCost wei', (est * gasPrice).toString());
if (est * gasPrice > bal) { console.error('INSUFFICIENT'); process.exit(2); }

const hash = await wallet.deployContract({ abi: art.abi, bytecode: art.bytecode, args: [PAYOUT, BASE] });
console.log('tx', hash);
const receipt = await pub.waitForTransactionReceipt({ hash });
console.log('status', receipt.status, 'contract', receipt.contractAddress, 'gasUsed', receipt.gasUsed.toString(), 'effectiveGasPrice', receipt.effectiveGasPrice.toString(), 'cost wei', (receipt.gasUsed * receipt.effectiveGasPrice).toString());
fs.writeFileSync(new URL('../build/deployment.json', import.meta.url), JSON.stringify({ network: 'Base mainnet', chainId: 8453, contract: receipt.contractAddress, tx: hash, deployer: account.address, payout: PAYOUT, baseURI: BASE, gasUsed: receipt.gasUsed.toString() }, null, 2));

// read-back verification
const addr = receipt.contractAddress;
for (const fn of ['name','symbol','MAX_SUPPLY','MINT_PRICE','MAX_PER_WALLET','payout','owner','baseURI','mintOpen','totalMinted']) {
  const v = await pub.readContract({ address: addr, abi: art.abi, functionName: fn });
  console.log('read', fn, '=', v.toString());
}
const code = await pub.getCode({ address: addr });
console.log('code bytes', (code.length - 2) / 2);
