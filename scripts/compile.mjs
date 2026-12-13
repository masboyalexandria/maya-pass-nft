import solc from 'solc';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../contracts/MayaPass.sol', import.meta.url), 'utf8');
const input = { language: 'Solidity', sources: { 'MayaPass.sol': { content: src } },
  settings: { optimizer: { enabled: true, runs: 200 }, outputSelection: { '*': { '*': ['abi', 'evm.bytecode.object', 'evm.deployedBytecode.object'] } } } };
const out = JSON.parse(solc.compile(JSON.stringify(input)));
const errs = (out.errors || []).filter(e => e.severity === 'error');
if (errs.length) { console.error(errs.map(e => e.formattedMessage).join('\n')); process.exit(1); }
const c = out.contracts['MayaPass.sol'].MayaPass;
fs.mkdirSync(new URL('../build', import.meta.url), { recursive: true });
fs.writeFileSync(new URL('../build/MayaPass.json', import.meta.url), JSON.stringify({ abi: c.abi, bytecode: '0x' + c.evm.bytecode.object, deployedBytecode: '0x' + c.evm.deployedBytecode.object }, null, 2));
console.log('compiled ok, bytecode bytes', c.evm.bytecode.object.length / 2, 'deployed bytes', c.evm.deployedBytecode.object.length / 2);
