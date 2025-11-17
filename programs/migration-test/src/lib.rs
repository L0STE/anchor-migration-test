use anchor_lang::prelude::*;

declare_id!("7XvqhFJbytvvw2uX6eA8ezFrnFuxG28mRfwmkeSkmkit");

#[program]
pub mod migration_test {
    use super::*;

    pub fn create_account(ctx: Context<CreateAccount>) -> Result<()> {
        ctx.accounts.account.data = 1;
        Ok(())
    }

    pub fn migrate(ctx: Context<Migrate>) -> Result<()> {
        if !ctx.accounts.account.is_already_migrated() {
            ctx.accounts.account.migrate(AccountV2 { data: ctx.accounts.account.data, new_field: 2 })?;
        }

        msg!("Account migrated: {:?}", ctx.accounts.account.as_new()?.new_field);

        Ok(())
    }

    pub fn migrate_strict(ctx: Context<MigrateStrict>) -> Result<()> {
        ctx.accounts.account.migrate(AccountV2 { data: ctx.accounts.account.data, new_field: 2 })?;
        Ok(())
    }
}

#[account]
#[derive(InitSpace)]
pub struct AccountV1 {
    pub data: u64,
}


#[account]
#[derive(InitSpace)]
pub struct AccountV2 {
    pub data: u64,
    pub new_field: u64,
}

#[derive(Accounts)]
pub struct CreateAccount<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,
    #[account(
        init, 
        payer = payer, 
        space = 8 + AccountV1::INIT_SPACE)]
    pub account: Account<'info, AccountV1>,
    pub system_program: Program<'info, System>,
}


#[derive(Accounts)]
pub struct Migrate<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,
    #[account(
        mut,
        realloc = 8 + AccountV2::INIT_SPACE,
        realloc::payer = payer,
        realloc::zero = true,
    )]
    pub account: Migration<'info, AccountV1, AccountV2>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct MigrateStrict<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,
    #[account(
        mut,
        realloc = 8 + AccountV2::INIT_SPACE,
        realloc::payer = payer,
        realloc::zero = true,
        migrate = "strict"
    )]
    pub account: Migration<'info, AccountV1, AccountV2>,
    pub system_program: Program<'info, System>,
}



