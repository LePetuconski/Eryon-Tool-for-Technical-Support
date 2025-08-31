use std::process::{Command, Stdio};
use std::io::{BufRead, BufReader};
use tauri::AppHandle;
use tauri::Emitter;

#[tauri::command]
fn flush_dns() -> Result<String, String> {
    let output = Command::new("cmd")
        .args(&["/C", "ipconfig", "/flushdns"])
        .output()
        .map_err(|e| format!("Erro ao executar comando: {}", e))?;

    if output.status.success() {
        Ok("Cache DNS limpo com sucesso.".to_string())
    } else {
        Err(format!(
            "Falha ao limpar cache DNS: {}",
            String::from_utf8_lossy(&output.stderr)
        ))
    }
}

#[tauri::command]
fn send_ping(app: AppHandle, domain: String) {
    tauri::async_runtime::spawn(async move {
        let mut child = Command::new("cmd")
            .args(&["/C", "ping", &domain])
            .stdout(Stdio::piped())
            .spawn()
            .expect("falha ao executar ping");

        if let Some(stdout) = child.stdout.take() {
            let reader = BufReader::new(stdout);
            for line in reader.lines() {
                if let Ok(l) = line {
                    app.emit("ping-output", l).unwrap();
                }
            }
        }
    });
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![flush_dns])
        .invoke_handler(tauri::generate_handler![send_ping])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
