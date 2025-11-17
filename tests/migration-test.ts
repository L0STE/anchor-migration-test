import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { MigrationTest } from "../target/types/migration_test";

describe("migration-test", () => {
  anchor.setProvider(anchor.AnchorProvider.env());
  const program = anchor.workspace.migrationTest as Program<MigrationTest>;
  const provider = anchor.getProvider();
  const connection = provider.connection;

  let account = anchor.web3.Keypair.generate();

  it("Create account", async () => {
    const tx = await program.methods
      .createAccount()
      .accountsStrict({
        payer: provider.wallet.publicKey,
        account: account.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .signers([account])
      .rpc();
  });

  it("Migrate account", async () => {
    const tx = await program.methods
      .migrate()
      .accountsStrict({
        payer: provider.wallet.publicKey,
        account: account.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      }).rpc();
  });

  it("Migrate account already migrated", async () => {
    const tx = await program.methods
      .migrate()
      .accountsStrict({
        payer: provider.wallet.publicKey,
        account: account.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      }).rpc();
  });

  it("Try to migrate account already migrated strict", async () => {
    const tx = await program.methods
      .migrateStrict()
      .accountsStrict({
        payer: provider.wallet.publicKey,
        account: account.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      }).rpc();
  });

  let account2 = anchor.web3.Keypair.generate();

  it("Create account2", async () => {
    const tx = await program.methods
      .createAccount()
      .accountsStrict({
        payer: provider.wallet.publicKey,
        account: account2.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .signers([account2])
      .rpc();
  });

  it("Migrate account strict", async () => {
    const tx = await program.methods
      .migrateStrict()
      .accountsStrict({
        payer: provider.wallet.publicKey,
        account: account2.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      }).rpc();
  });
});
