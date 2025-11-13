// Anchor program scaffold - simple event emission for escrow created
use anchor_lang::prelude::*;

declare_id!("Fg6PaFpoGXkYsidMpWxqSWG9vhy5b2Vh3Gq5jzQW8k6b"); // replace with real id after deploy

#[program]
pub mod lasavo_stablecoin {
    use super::*;
    pub fn create_escrow(ctx: Context<CreateEscrow>, amount: u64) -> Result<()> {
        emit!(EscrowCreated { payer: *ctx.accounts.payer.key, payee: *ctx.accounts.payee.key, amount, timestamp: Clock::get()?.unix_timestamp });
        Ok(())
    }
}

#[derive(Accounts)]
pub struct CreateEscrow<'info> {
    #[account(mut)] pub payer: Signer<'info>,
    /// CHECK: payee can be any pubkey
    pub payee: UncheckedAccount<'info>,
    pub system_program: Program<'info, System>,
}

#[event]
pub struct EscrowCreated {
    pub payer: Pubkey,
    pub payee: Pubkey,
    pub amount: u64,
    pub timestamp: i64,
}
