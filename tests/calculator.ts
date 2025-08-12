import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Calculator } from "../target/types/calculator";
import assert from "assert";

describe("calculator", () => {
  // Configure the client to use the local cluster.
  anchor.setProvider(anchor.AnchorProvider.env());

  const program = anchor.workspace.calculator as Program<Calculator>;
  const newAccount = anchor.web3.Keypair.generate();

  it("Is initialized!", async () => {
    // Add your test here.
    const tx = await program.methods.initialize()
    .accounts({
      newAccount: newAccount.publicKey,
      signer: anchor.getProvider().wallet.publicKey
    })
    .signers([newAccount])
    .rpc();
    console.log("Your transaction signature", tx);
  });

  it("Is Double!", async ()=> {
    const tx = await program.methods.double()
    .accounts({
      newAccount: newAccount.publicKey,
      signer: anchor.getProvider().wallet.publicKey,
    })
    .rpc();
    console.log("your transaction signature", tx);
    const account = await program.account.newAccount.fetch(newAccount.publicKey);
    assert.equal(account.data, 2);
  })

  it("is Halve!", async ()=>{
    const tx = await program.methods.halve()
    .accounts({
      newAccount: newAccount.publicKey,
      
    })
    .rpc();
    console.log("your transaction signature", tx);
    const account = await program.account.newAccount.fetch(newAccount.publicKey);
    assert.equal(account.data, 1)
  })
});
