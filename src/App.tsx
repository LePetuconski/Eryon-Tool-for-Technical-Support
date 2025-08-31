import "./App.css"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Icon } from "@iconify/react"
import { JSX, useEffect, useRef, useState } from "react"
import { listen } from "@tauri-apps/api/event"
import { invoke } from "@tauri-apps/api/core"

interface Functionality {
  title: string
  subtitle: string
  command: string
  icon: JSX.Element
}

type Page = "home" | "ping"

function App() {
  const [page, setPage] = useState<Page>("home")
  const [logs, setLogs] = useState<string[]>([])

  const pingInputRef = useRef<HTMLInputElement | null>(null)

  const functionalities: Functionality[] = [
    {
      title: "Reiniciar Computador",
      subtitle: "Reinicia o computador rapidamente",
      command: "restart_computer",
      icon: <Icon icon="mdi:restart" width={32} height={32} />,
    },
    {
      title: "Limpeza de arquivos temporários e SFC",
      subtitle: "Limpeza de arquivos temporários e executa o System Filecher",
      command: "clear_computer",
      icon: <Icon icon="mdi:broom" width={32} height={32} />,
    },
    {
      title: "Flush DNS",
      subtitle: "Limpar o cache do resolvedor DNS",
      command: "flush_dns",
      icon: <Icon icon="mdi:dns" width={32} height={32} />,
    },
    {
      title: "Ver configuração da rede",
      subtitle: "Exibir configurações detalhadas de rede",
      command: "network_settings",
      icon: <Icon icon="mdi:network-outline" width={32} height={32} />,
    },
    {
      title: "Ping",
      subtitle: "Envia um ping para servidores",
      command: "send_ping",
      icon: <Icon icon="mdi:radar" width={32} height={32} />,
    },
    {
      title: "Corrigir erros de impressora",
      subtitle: "Corrigir erros: 0x000011b, 0x00000bcb, 0x00000709",
      command: "fix_printing_errors",
      icon: <Icon icon="mdi:printer-alert" width={32} height={32} />,
    },
    {
      title: "Reinicia o spooler da impressora",
      subtitle: "Reinicie o serviço de spooler da impressora",
      command: "restart_spooler_service",
      icon: <Icon icon="ph:arrows-clockwise-bold" width={32} height={32} />,
    },
    {
      title: "Tracert",
      subtitle: "Rastrear a rota até um servidor",
      command: "tracert",
      icon: <Icon icon="mdi:routes" width={32} height={32} />,
    },
    {
      title: "Teste de Velocidade",
      subtitle: "Verificar velocidade de download e upload da conexão",
      command: "speed_test",
      icon: <Icon icon="mdi:gauge" width={32} height={32} />,
    },
  ]

  const handleCommand = async (command: string) => {
    switch (command) {
      case "send_ping":
        setPage("ping")
        break

      default:
        break
    }
  }

  useEffect(() => {
    const unlisten = listen<string>("ping-output", (event) => {
      setLogs((prev) => [...prev, event.payload])
    })

    return () => {
      unlisten.then((f) => f())
    }
  }, [])

  async function handlePing() {
    if (!pingInputRef?.current?.value) return

    setLogs([])
    await invoke("send_ping", { domain: pingInputRef.current.value })
  }

  return (
    <main className="py-6 px-4 bg-white min-h-dvh select-none">
      {page === "home" && (
        <>
          <h1 className="text-center text-3xl font-bold text-black/80">
            Utilitários
          </h1>
          <div className="flex flex-col gap-2 mt-6">
            {functionalities.map((func) => (
              <button
                key={func.command}
                className="border border-gray-300/55 rounded-md p-3 flex gap-3 items-center hover:bg-indigo-400 hover:text-white hover:shadow-sm transition-colors duration-300 cursor-pointer text-start"
                onClick={() => handleCommand(func.command)}
              >
                {func.icon}
                <div>
                  <p className="text-sm font-semibold">{func.title}</p>
                  <p className="text-xs">{func.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </>
      )}

      {page === "ping" && (
        <div className="space-y-4">
          <Button onClick={() => setPage("home")} size="sm">
            {"<"} Voltar
          </Button>
          <div className="flex flex-row items-center gap-2">
            <Input
              ref={pingInputRef}
              type="url"
              maxLength={255}
              placeholder="Digite o domínio (ex: google.com)"
              className="placeholder:text-sm"
            />
            <Button onClick={handlePing}>Enviar</Button>
          </div>
          <pre>{logs.join("\n")}</pre>
        </div>
      )}
    </main>
  )
}

export default App
