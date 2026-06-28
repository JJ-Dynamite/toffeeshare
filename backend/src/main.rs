use axum::{extract::Multipart, routing::{get, post}, Router, http::StatusCode, Json};
use serde::{Deserialize, Serialize};
use std::net::SocketAddr;

#[derive(Serialize)]
struct UploadResponse { share_link: String, encryption_key: String, filename: String, size: u64 }

async fn health() -> &'static str { "OK" }
async fn root() -> &'static str { "ToffeeShare API - Encrypted P2P File Transfer" }

async fn upload(mut multipart: Multipart) -> Result<Json<UploadResponse>, StatusCode> {
    let mut filename = "unknown".to_string();
    let mut size = 0u64;
    while let Some(field) = multipart.next_field().await.map_err(|_| StatusCode::BAD_REQUEST)? {
        if field.name().unwrap_or("") == "file" {
            filename = field.file_name().unwrap_or("unknown").to_string();
            let bytes = field.bytes().await.map_err(|_| StatusCode::BAD_REQUEST)?;
            size = bytes.len() as u64;
        }
    }
    let id = uuid::Uuid::new_v4().to_string();
    let key = base64::Engine::encode(&base64::engine::general_purpose::STANDARD, &id.as_bytes()[..16]);
    Ok(Json(UploadResponse {
        share_link: format!("https://toffeeshare.com/{}", id),
        encryption_key: key,
        filename,
        size,
    }))
}

#[tokio::main]
async fn main() {
    tracing_subscriber::init();
    let app = Router::new()
        .route("/", get(root))
        .route("/health", get(health))
        .route("/upload", post(upload));
    let addr = SocketAddr::from(([0, 0, 0, 0], 3001));
    println!("ToffeeShare running on {}", addr);
    axum::Server::bind(&addr).serve(app.into_make_service()).await.unwrap();
}
