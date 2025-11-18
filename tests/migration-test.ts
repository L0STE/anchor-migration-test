import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { MigrationTest } from "../target/types/migration_test";

describe("migration-test", () => {
  anchor.setProvider(anchor.AnchorProvider.env());
  const program = anchor.workspace.migrationTest as Program<MigrationTest>;
  const provider = anchor.getProvider();
  const connection = provider.connection;


  it("Just migrate", async () => {
    let account = anchor.web3.Keypair.generate();

    const createAccountIx = await program.methods
      .createAccount()
      .accountsStrict({
        payer: provider.wallet.publicKey,
        account: account.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .instruction();

    const migrateIx = await program.methods
      .migrate()
      .accountsStrict({
        payer: provider.wallet.publicKey,
        account: account.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .instruction();

    const tx = new anchor.web3.Transaction().add(createAccountIx, migrateIx);
    await connection.sendTransaction(tx, [provider.wallet.payer, account]);
  });

  it("Migrate and read", async () => {
    let account = anchor.web3.Keypair.generate();

    const createAccountIx = await program.methods
      .createAccount()
      .accountsStrict({
        payer: provider.wallet.publicKey,
        account: account.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .instruction();

    const migrateAndReadIx = await program.methods
      .migrateAndRead()
      .accountsStrict({
        payer: provider.wallet.publicKey,
        account: account.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .instruction();

    const tx = new anchor.web3.Transaction().add(createAccountIx, migrateAndReadIx);
    await connection.sendTransaction(tx, [provider.wallet.payer, account]);
  });

  it("Migrate and mutate", async () => {
    let account = anchor.web3.Keypair.generate();

    const createAccountIx = await program.methods
      .createAccount()
      .accountsStrict({
        payer: provider.wallet.publicKey,
        account: account.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .instruction();

    const migrateAndMutateIx = await program.methods
      .migrateAndMutate()
      .accountsStrict({
        payer: provider.wallet.publicKey,
        account: account.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .instruction();

    const tx = new anchor.web3.Transaction().add(createAccountIx, migrateAndMutateIx);
    await connection.sendTransaction(tx, [provider.wallet.payer, account]);
  });
});
