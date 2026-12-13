import { createVM } from '@ethereumjs/vm';
import { Mainnet, createCustomCommon } from '@ethereumjs/common';
import { createAddressFromString, Account, hexToBytes, bytesToHex } from '@ethereumjs/util';
import { encodeFunctionData, decodeFunctionResult, encodeDeployData } from 'viem';
import fs from 'node:fs';
import assert from 'node:assert';

const art = JSON.parse(fs.readFileSync(new URL('../build/MayaPass.json', import.meta.url), 'utf8'));
const PAYOUT = '0xdcd738BCe2c3047D723527B98455AB731E5B7CA7';
const OWNER = '0x723C179BF1359e484ACf6E624837673cBa37F247';
const BUYER = '0x1111111111111111111111111111111111111111';
const BASE = 'https://raw.githubusercontent.com/masboyalexandria/maya-pass-nft/main/metadata/';

const vm = await createVM({ common: createCustomCommon(Mainnet, { chainId: 8453 }) });
for (const a of [OWNER, BUYER]) await vm.stateManager.putAccount(createAddressFromString(a), new Account(0n, 10n ** 19n));

async function call(from, to, data, value = 0n) {
  const r = await vm.evm.runCall({ caller: createAddressFromString(from), to: to ? createAddressFromString(to) : undefined, data: hexToBytes(data), value, gasLimit: 3_000_000n });
  return r;
}
const deployData = encodeDeployData({ abi: art.abi, bytecode: art.bytecode, args: [PAYOUT, BASE] });
const dep = await call(OWNER, null, deployData);
assert(!dep.execResult.exceptionError, 'deploy: ' + dep.execResult.exceptionError?.error);
const addr = dep.createdAddress.toString();
console.log('deployed local', addr, 'gas', dep.execResult.executionGasUsed.toString());

async function read(fn, args = []) {
  const r = await call(OWNER, addr, encodeFunctionData({ abi: art.abi, functionName: fn, args }));
  assert(!r.execResult.exceptionError, fn);
  return decodeFunctionResult({ abi: art.abi, functionName: fn, data: bytesToHex(r.execResult.returnValue) });
}
async function send(from, fn, args = [], value = 0n) {
  return call(from, addr, encodeFunctionData({ abi: art.abi, functionName: fn, args }), value);
}

assert.equal(await read('MAX_SUPPLY'), 100n);
assert.equal(await read('MINT_PRICE'), 1000000000000000n);
assert.equal((await read('payout')).toLowerCase(), PAYOUT.toLowerCase());

// wrong price reverts
let r = await send(BUYER, 'mint', [1n], 1n);
assert(r.execResult.exceptionError, 'wrong price must revert');
// mint 2 ok
r = await send(BUYER, 'mint', [2n], 2000000000000000n);
assert(!r.execResult.exceptionError, 'mint2');
console.log('mint gas', r.execResult.executionGasUsed.toString());
assert.equal(await read('totalMinted'), 2n);
assert.equal((await read('ownerOf', [1n])).toLowerCase(), BUYER.toLowerCase());
assert.equal(await read('tokenURI', [1n]), BASE + '1.json');
// wallet cap: +2 would exceed 3
r = await send(BUYER, 'mint', [2n], 2000000000000000n);
assert(r.execResult.exceptionError, 'cap must revert');
// redeem by non-owner reverts, owner ok, double redeem reverts
r = await send(BUYER, 'markRedeemed', [1n]); assert(r.execResult.exceptionError);
r = await send(OWNER, 'markRedeemed', [1n]); assert(!r.execResult.exceptionError);
assert.equal(await read('redeemed', [1n]), true);
r = await send(OWNER, 'markRedeemed', [1n]); assert(r.execResult.exceptionError);
// transfer
r = await send(BUYER, 'transferFrom', [BUYER, OWNER, 2n]); assert(!r.execResult.exceptionError);
assert.equal((await read('ownerOf', [2n])).toLowerCase(), OWNER.toLowerCase());
// withdraw goes to payout only
const before = (await vm.stateManager.getAccount(createAddressFromString(PAYOUT)))?.balance ?? 0n;
r = await send(BUYER, 'withdraw'); assert(!r.execResult.exceptionError);
const after = (await vm.stateManager.getAccount(createAddressFromString(PAYOUT))).balance;
assert.equal(after - before, 2000000000000000n);
assert.equal(await read('supportsInterface', ['0x80ac58cd']), true);
console.log('ALL TESTS PASS');
