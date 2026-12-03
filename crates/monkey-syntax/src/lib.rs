//! Lexer and token model for Monkey C.
//!
//! [`lex`] is the permissive entry point (tokens only); [`lex_full`]
//! additionally returns lexical diagnostics with source spans.

mod lexer;
mod token;

pub use lexer::{LexResult, is_control_keyword, lex, lex_full};
pub use token::{CONTROL_KEYWORDS, KEYWORDS, Token, TokenKind};
