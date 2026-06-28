use axum::{Router, Json};
use serde::{Deserialize, Serialize};
use uuid::Uuid;

#[derive(Deserialize)]
struct ScheduleRequest { email: String, message: String, send_date: String }
#[derive(Serialize)]
struct ScheduleResponse { id: String, email: String, message: String, send_date: String, status: String }

#[tokio::main]
async fn main() {
    tracing_subscriber::fmt::init();
    let app = Router::new()
        .route("/", axum::routing::get(root))
        .route("/health", axum::routing::get(health))
        .route("/schedule", axum::routing::post(schedule_email))
        .layer(tower_http::cors::CorsLayer::permissive());
    let port = std::env::var("PORT").unwrap_or_else(|_| "3001".into());
    let listener = tokio::net::TcpListener::bind(format!("0.0.0.0:{}", port)).await.unwrap();
    tracing::info!("futureme backend running on :{}", port);
    axum::serve(listener, app).await.unwrap();
}

async fn root() -> Json<serde_json::Value> { Json(serde_json::json!({"service": "futureme", "status": "running"})) }
async fn health() -> Json<serde_json::Value> { Json(serde_json::json!({"status": "healthy"})) }

async fn schedule_email(Json(req): Json<ScheduleRequest>) -> Json<ScheduleResponse> {
    Json(ScheduleResponse { id: Uuid::new_v4().to_string(), email: req.email, message: req.message, send_date: req.send_date, status: "scheduled".into() })
}
