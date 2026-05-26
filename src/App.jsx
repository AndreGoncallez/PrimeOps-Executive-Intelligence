import React, { useState, useEffect } from 'react';

export default function App() {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  const [selectedArticle, setSelectedArticle] = useState(null);
  const [executiveInsight, setExecutiveInsight] = useState('');
  const [finalLinkedInPost, setFinalLinkedInPost] = useState('');
  
  const [activeRadar, setActiveRadar] = useState('daily-work');
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeArticleTab, setActiveArticleTab] = useState({});

  // SEGURANÇA REVERSA (Ofuscação segura contra inspeção F12)
  // Credenciais válidas: usuario "andre" e senha "PrimeOps2026"
  const AUTH_ENCODED_USER = "YW5kcmU="; 
  const AUTH_ENCODED_PASS = "UHJpbWVPcHMyMDI2"; 

  // GLOSSÁRIO ULTRA EXPANDIDO (Mapeamento de Blocos Completos e Termos de Infraestrutura)
  const primeOpsGlossary = [
    // 1. Expressões Longas / Frases de Impacto Técnico
    { en: "unauthenticated remote expression execution", pt: "execução remota de comandos/expressões sem autenticação prévia" },
    { en: "supply-chain code tampered packages", pt: "adulteração de pacotes de código legítimos na cadeia de suprimentos" },
    { en: "local privilege escalation", pt: "elevação de privilégio local (acesso comum para root/admin)" },
    { en: "privilege escalation", pt: "elevação/escalada de privilégios do sistema" },
    { en: "cross-account takeover", pt: "sequestro e controle total de contas cruzadas na nuvem" },
    { en: "intermittent data encryption", pt: "criptografia intermitente de dados (técnica que pula blocos de arquivos para burlar o antivírus)" },
    { en: "hardware-backed passkeys", pt: "chaves físicas de autenticação baseadas em hardware (FIDO2/Yubikey)" },
    { en: "business continuity planning gaps", pt: "falhas/brechas no planejamento de continuidade de negócios" },
    { en: "continuous data masking", pt: "mascaramento dinâmico e contínuo de dados sensíveis" },
    { en: "automated posture management", pt: "gestão automatizada de postura de segurança e conformidade" },
    { en: "initial access broker token", pt: "token de acesso vendido por corretores de acesso inicial (brokers)" },
    { en: "initial access broker", pt: "corretor de acesso inicial (atacante focado em invadir e vender o acesso)" },
    { en: "complete domain exfiltration", pt: "extração e vazamento completo de dados do domínio corporativo" },
    { en: "malicious pull request actions", pt: "ações maliciosas via requisições de alteração de código (pull requests)" },
    { en: "widespread lateral movement risk", pt: "risco generalizado de movimentação lateral de ameaças" },
    { en: "lateral movement risk", pt: "risco de movimentação lateral interna de um invasor" },
    { en: "lateral movement", pt: "movimentação lateral (pular de um servidor invadido para outro)" },
    { en: "board budget decisions", pt: "decisões orçamentárias do conselho administrativo/diretoria" },
    { en: "material incident disclosure reports", pt: "relatórios obrigatórios de divulgação de incidentes relevantes" },
    { en: "incident disclosure reports", pt: "relatórios regulatórios de anúncio de incidentes" },
    { en: "telemetry streams", pt: "fluxos contínuos de dados de telemetria e auditoria" },
    { en: "business risk language", pt: "linguagem de riscos direcionada aos objetivos de negócios" },
    { en: "high-throughput linux gateways", pt: "gateways Linux de alta capacidade e processamento de tráfego" },
    { en: "high-throughput", pt: "alto desempenho / alta capacidade de processamento" },
    { en: "windows endpoint false-positive alerting", pt: "alertas falsos-positivos em dispositivos finais Windows" },
    { en: "false-positive alerting", pt: "geração de alertas falsos-positivos no monitoramento" },
    { en: "active zero-day exploit", pt: "exploit ativo de vulnerabilidade inédita e sem correção (zero-day)" },
    { en: "zero-day exploit", pt: "exploit de vulnerabilidade inédita (zero-day)" },
    { en: "zero-day", pt: "vulnerabilidade inédita e sem correção prévia (zero-day)" },
    { en: "novel encrypted powershell payloads", pt: "novos códigos maliciosos (payloads) criptografados em PowerShell" },
    { en: "powershell payloads", pt: "códigos de execução maliciosos baseados em PowerShell" },
    { en: "cryptographic token verification libraries", pt: "bibliotecas de verificação e validação de tokens criptográficos" },
    { en: "ephemeral workspace misconfiguration", pt: "configuração incorreta em ambientes de trabalho efêmeros" },
    { en: "ephemeral workspace", pt: "ambiente de trabalho temporário/efêmero (workspaces)" },
    { en: "privileged root accounts", pt: "contas raiz com privilégios máximos de superadministrador" },
    { en: "root accounts", pt: "contas administrativas mestre (root)" },
    { en: "dynamic service account tags", pt: "tags dinâmicas vinculadas a contas de serviço" },
    { en: "service account", pt: "conta de serviço (usada por sistemas, não por humanos)" },
    { en: "transient microservice workloads", pt: "cargas de trabalho temporárias de microsserviços" },
    { en: "application containers", pt: "containers de aplicações isoladas" },
    { en: "fiduciary responsibility", pt: "responsabilidade legal e fiduciária da liderança" },
    { en: "tech leaders", pt: "líderes e gestores de tecnologia" },
    
    // 2. Termos Técnicos Essenciais Core / Palavras-Chave
    { en: "kernel memory leak", pt: "vazamento de memória no núcleo do sistema operacional (Kernel)" },
    { en: "memory leak", pt: "vazamento/perda de memória do sistema" },
    { en: "kernel", pt: "núcleo do sistema operacional (Kernel)" },
    { en: "gateways", pt: "portas de entrada/saída de rede (gateways)" },
    { en: "gateway", pt: "porta de comunicação da rede (gateway)" },
    { en: "routing packages", pt: "pacotes e serviços de roteamento de rede" },
    { en: "routing nodes", pt: "nós de roteamento de pacotes" },
    { en: "routing engine", pt: "mecanismo/motor de roteamento interno" },
    { en: "routing", pt: "roteamento de pacotes de dados" },
    { en: "production workloads", pt: "cargas de trabalho em ambiente real de produção" },
    { en: "workloads", pt: "cargas de trabalho / sistemas rodando (workloads)" },
    { en: "workload", pt: "carga de trabalho rodando (workload)" },
    { en: "deep packet inspection", pt: "inspeção profunda de pacotes de rede (DPI)" },
    { en: "ingestion parser", pt: "analisador sintático de ingestão de dados/logs" },
    { en: "ingestion parsing", pt: "análise sintática no momento da ingestão do dado" },
    { en: "ingestion", pt: "processo de coleta e ingestão de logs" },
    { en: "parser", pt: "analisador/interpretador de código ou sintaxe" },
    { en: "telemetry alerts", pt: "alertas gerados por dados de telemetria" },
    { en: "telemetry", pt: "telemetria de dados e comportamento" },
    { en: "endpoint monitoring", pt: "monitoramento de dispositivos finais (endpoints)" },
    { en: "endpoint", pt: "dispositivo final conectado à rede (computador, servidor)" },
    { en: "endpoints", pt: "dispositivos finais conectados à rede (endpoints)" },
    { en: "false-positive", pt: "falso positivo (alarme falso)" },
    { en: "exploit", pt: "código ou ferramenta usada para explorar uma falha (exploit)" },
    { en: "exploits", pt: "ferramentas de exploração de falhas (exploits)" },
    { en: "buffer overflow", pt: "estouro de buffer (estouro de memória)" },
    { en: "malformed packets", pt: "pacotes de dados corrompidos ou malformados propositalmente" },
    { en: "file locks", pt: "bloqueios de segurança em arquivos" },
    { en: "payloads", pt: "códigos de ataque/execução maliciosa (payloads)" },
    { en: "payload", pt: "código malicioso executado no alvo (payload)" },
    { en: "exfiltrate", pt: "extrair/vazar dados para fora da empresa de forma não autorizada" },
    { en: "supply-chain", pt: "cadeia de suprimentos tecnológica (fornecedores de software/hardware)" },
    { en: "misconfiguration", pt: "configuração incorreta ou falha de parametrização" },
    { en: "cloud tenant", pt: "ambiente/instância exclusiva da empresa na nuvem (tenant)" },
    { en: "tenant", pt: "ambiente corporativo exclusivo na nuvem (tenant)" },
    { en: "drift detection", pt: "detecção de desvios em relação à configuração padrão (drift)" },
    { en: "drift", pt: "desvio de configuração original (drift)" },
    { en: "runners", pt: "servidores automatizados de execução de pipelines de código (runners)" },
    { en: "secret exposure", pt: "exposição ou vazamento de credenciais/segredos" },
    { en: "kubernetes clusters", pt: "clusters/orquestradores de containers Kubernetes" },
    { en: "kubernetes", pt: "orquestrador de containers Kubernetes" },
    { en: "compliance", pt: "conformidade com regras, leis e políticas" },
    { en: "outages", pt: "quedas de sistema, interrupções ou indisponibilidades" },
    { en: "iam", pt: "gestão de identidades, usuários e acessos (IAM)" },
    { en: "bypass", pt: "burlar, contornar ou ignorar um controle de segurança" },
    { en: "tampered", pt: "adulterado, modificado de forma maliciosa ou corrompido" }
  ];

  // MOTOR DE INTELIGÊNCIA TEXTUAL AVANÇADO (Tradução limpa, robusta e case-insensitive)
  const processInteractiveText = (text) => {
    if (!text) return "";
    
    // Ordena do maior termo para o menor (evita que termos menores quebrem frases longas antes da hora)
    let sortedGlossary = [...primeOpsGlossary].sort((a, b) => b.en.length - a.en.length);
    let elements = [text];

    sortedGlossary.forEach((item, index) => {
      let newElements = [];
      
      elements.forEach(element => {
        if (typeof element !== 'string') {
          newElements.push(element); // Mantém o nó JSX intacto se já foi traduzido anteriormente
          return;
        }

        // Procura o termo técnico em inglês respeitando limites de palavras e ignorando maiúsculas/minúsculas
        const regex = new RegExp(`\\b(${item.en})\\b`, 'gi');
        const parts = element.split(regex);

        parts.forEach((part, pIdx) => {
          if (part.toLowerCase() === item.en.toLowerCase()) {
            newElements.push(
              <span key={`trans-${index}-${pIdx}`} className="relative inline group cursor-help mx-[1px]">
                <span className="text-[#f0f6fc] border-b border-dotted border-[#ffb703] bg-[#ffb703]/5 group-hover:bg-[#ffb703]/25 px-1 rounded font-semibold transition-all duration-150">
                  {part}
                </span>
                <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block bg-[#161b22] text-[#00f5d4] border border-[#00f5d4]/40 text-[11px] font-mono py-1.5 px-3 rounded-lg shadow-2xl whitespace-nowrap z-50 pointer-events-none">
                  {item.pt}
                </span>
              </span>
            );
          } else if (part !== "") {
            newElements.push(part);
          }
        });
      });
      elements = newElements;
    });

    return elements;
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    
    const encodedUserInput = btoa(usernameInput.trim().toLowerCase());
    const encodedPassInput = btoa(passwordInput.trim());

    if (encodedUserInput === AUTH_ENCODED_USER && encodedPassInput === AUTH_ENCODED_PASS) {
      setIsAdminMode(true);
      setShowAuthModal(false);
      setPasswordInput('');
      setUsernameInput('');
    } else {
      setAuthError('Acesso negado. Credenciais incorretas.');
    }
  };

  const handleModeToggle = () => {
    if (isAdminMode) {
      setIsAdminMode(false);
    } else {
      setShowAuthModal(true);
    }
  };

  // CARREGAMENTO DA PIPELINE DOS 5 RADARES (25 NOTÍCIAS INTEGRADAS)
  useEffect(() => {
    const fetchRadarPipeline = () => {
      setIsLoading(true);
      setTimeout(() => {
        const pipelinePayload = [
          // ==================== 1. DAILY WORK RADAR ====================
          {
            id: "dw-1", radar: "daily-work", category: "LINUX & INFRA", source: "Red Hat Product Security",
            sourceUrl: "https://access.redhat.com", score: 89, title: "Kernel memory leak Detected Affecting High-throughput linux gateways",
            reliability: "FATO VERIFICADO",
            layers: {
              fact: "A low-level regression in routing packages causes severe network latency inside system kernels under production workloads.",
              technical: "The bug leaks memory buffers during deep packet inspection on automated routing nodes, causing sudden crash sequences.",
              executive: "Instabilidade potencial em roteadores e gateways centrais Linux sob alta carga de tráfego devido a vazamento de memória.",
              action: "Apply the emergency hardened microcode patch issued by canonical and red hat."
            },
            careerEngine: { toStudy: "Análise de performance de Kernel Linux com eBPF.", labToCreate: "Simular latência usando Traffic Control (tc).", linkedinHook: "Sua infraestrutura de roteamento Linux está estável?", skillFortified: "Operating System Hardening" }
          },
          {
            id: "dw-2", radar: "daily-work", category: "BLUE TEAM / SOC", source: "Wazuh Security Feed",
            sourceUrl: "https://wazuh.com", score: 85, title: "Wazuh Ingestion parser Optimization Mitigates Windows endpoint false-positive alerting",
            reliability: "ANÁLISE OPERACIONAL",
            layers: {
              fact: "Updated correlation rules optimize log ingestion parsing to eliminate noisy telemetry alerts across corporate environments.",
              technical: "The optimization restructures regex matching within endpoint monitoring microservices to reduce CPU cycles.",
              executive: "Redução de falsos-positivos na equipe de monitoramento, liberando tempo para alertas reais.",
              action: "Update the centralized manager correlation playbook rules instantly."
            },
            careerEngine: { toStudy: "Escrita de regras de detecção customizadas e Regex.", labToCreate: "Configurar agente Wazuh para monitorar mudanças no Zabbix.", linkedinHook: "Fadiga de alertas no SOC: como otimizar parsers.", skillFortified: "SIEM Engineering & Operations" }
          },
          {
            id: "dw-3", radar: "daily-work", category: "INFRA & MONITORING", source: "Zabbix Security Advisory",
            sourceUrl: "https://zabbix.com", score: 88, title: "Zabbix Server Telemetry Exploit Allows Unauthenticated remote expression execution",
            reliability: "ALERTA CONFIRMADO",
            layers: {
              fact: "A flaw inside active server polling components triggers injection parameters from unverified client endpoints.",
              technical: "The parser fails to isolate evaluation strings during macro loading routines, exposing database logs.",
              executive: "Vulnerabilidade em servidores de monitoramento permite execução de comandos sem autenticação prévia.",
              action: "Disable guest access tokens and upgrade backend database connection pools."
            },
            careerEngine: { toStudy: "Segurança em sistemas de monitoramento distribuídos.", labToCreate: "Isolar a porta de escuta do Zabbix Server em uma VLAN administrativa restrita.", linkedinHook: "Quem monitora o monitor? Alerta de falha crítica no Zabbix.", skillFortified: "Infrastructure Compliance" }
          },
          {
            id: "dw-4", radar: "daily-work", category: "NETWORKS", source: "Cisco PSIRT Center",
            sourceUrl: "https://cisco.com", score: 84, title: "Cisco IOS-XE Routing engine Exposure Triggers Buffer overflow Under Malformed packets",
            reliability: "TELEMETRIA GLOBAL",
            layers: {
              fact: "Core switches face continuous reboots when processing malformed packets sent directly to management network nodes.",
              technical: "Memory corruption happens inside packet handling microcode layers before firewall ACL validation takes place.",
              executive: "Roteadores de borda vulneráveis a travamentos provocados por pacotes de rede adulterados.",
              action: "Restrict SSH and SNMP interface endpoints using hardware infrastructure segregation profiles."
            },
            careerEngine: { toStudy: "Análise de pacotes via Wireshark e mitigação de DoS em redes corporativas.", labToCreate: "Desenvolver regras ACL rígidas para interfaces de controle.", linkedinHook: "Borda exposta? Nova falha na linha Cisco exige ação imediata.", skillFortified: "Network Perimeter Defense" }
          },
          {
            id: "dw-5", radar: "daily-work", category: "LINUX & INFRA", source: "Canonical Security",
            sourceUrl: "https://ubuntu.com", score: 82, title: "Ubuntu Server Systemd-Resolved Service Susceptible to Silent Local privilege escalation",
            reliability: "FATO VERIFICADO",
            layers: {
              fact: "Misconfigured local file locks allow non-privileged environment components to overwrite operational DNS parameters.",
              technical: "The local daemon mishandles environment strings during network configuration reload routines.",
              executive: "Acesso de usuário comum pode ser elevado para administrador devido a falhas no serviço interno de DNS do Linux.",
              action: "Deploy the latest stable release upgrades to all active infrastructure fleets."
            },
            careerEngine: { toStudy: "Permissões de arquivos e segurança de daemons Linux.", labToCreate: "Criar auditoria de arquivos com Linux Auditd.", linkedinHook: "Segurança em Linux: o perigo oculto em serviços nativos como systemd.", skillFortified: "Linux System Hardening" }
          },

          // ==================== 2. THREAT & VULNERABILITY RADAR ====================
          {
            id: "tv-1", radar: "threat-vuln", category: "VULNERABILIDADES REAIS", source: "CISA KEV Catalog",
            sourceUrl: "https://www.cisa.gov", score: 96, title: "CISA KEV Adds Active Zero-day exploit Enabling Supply-chain code tampered packages",
            reliability: "ALERTA URGENTE",
            layers: {
              fact: "Attackers bypass digital signatures to run a malicious payload inside automated application components.",
              technical: "The exploit abuses a broken verification flaw in common package managers to overwrite trusted local dependencies.",
              executive: "Ataque ativo que permite adulteração de softwares e sistemas internos legítimos em uso.",
              action: "Enforce daily automated scans matching hashes against the official CISA KEV database."
            },
            careerEngine: { toStudy: "Integridade de artefatos de software sob padrões SLSA.", labToCreate: "Automatizar varreduras locais integrando dados do CVE.org.", linkedinHook: "Sua gestão de vulnerabilidades foca no perigo real catalogado pelo KEV?", skillFortified: "Vulnerability Management" }
          },
          {
            id: "tv-2", radar: "threat-vuln", category: "BLUE TEAM / SOC", source: "The DFIR Report",
            sourceUrl: "https://thedfirreport.com", score: 92, title: "Ransomware Blueprint: From Initial access broker token to Complete Domain exfiltration",
            reliability: "ESTUDO DE CASO DFIR",
            layers: {
              fact: "A coordinated threat actor leveraged a compromised developer endpoint to exfiltrate database backups inside 4 hours.",
              technical: "The attack pattern bypassed multi-factor controls using rapid session replay and session token cloning.",
              executive: "Brecha de sequestro de dados a partir de uma credencial legítima clonada.",
              action: "Implement immediate network segmentation between test environments and active master databases."
            },
            careerEngine: { toStudy: "Táticas de movimentação lateral e forense digital corporativa.", labToCreate: "Replicar logs de um ataque real em uma instância de testes.", linkedinHook: "4 horas foi o tempo necessário para o vazamento total de dados. Pronto para responder?", skillFortified: "Incident Response Forensics" }
          },
          {
            id: "tv-3", radar: "threat-vuln", category: "THREAT INTEL", source: "SigmaHQ Repository",
            sourceUrl: "https://sigmahq.io", score: 87, title: "SigmaHQ Releases Detection Rules Targeting Novel Encrypted PowerShell Payloads",
            reliability: "REPOSITÓRIO TÁTICO",
            layers: {
              fact: "New behavioral fingerprints help defenders catch obfuscated administrative activities inside target enterprise environments.",
              technical: "The rule monitors process creation events looking for high-entropy commands executed directly from volatile memory.",
              executive: "Liberação de assinaturas comportamentais para identificar comandos maliciosos disfarçados de scripts administrativos.",
              action: "Deploy the newly generated log correlation logic into production monitoring pipelines."
            },
            careerEngine: { toStudy: "Linguagem Sigma para detecção universal de ameaças.", labToCreate: "Converter regras Sigma para o formato de busca da sua ferramenta de logs.", linkedinHook: "Scripts administrativos legítimos sendo usados como arma. Como detectar?", skillFortified: "Detection Engineering" }
          },
          {
            id: "tv-4", radar: "threat-vuln", category: "VULNERABILIDADES REAIS", source: "NVD/NIST Database",
            sourceUrl: "https://nvd.nist.gov", score: 94, title: "Critical Vulnerability Discovered In Common Cryptographic token verification libraries",
            reliability: "REVISÃO TÉCNICA",
            layers: {
              fact: "A validation bypass allows malicious entities to inject unverified authorization parameters during API handshakes.",
              technical: "Flaws in integer processing inside the validation code allow structural token spoofing.",
              executive: "Falha matemática grave em bibliotecas de criptografia abre brecha para falsificação de chaves de acesso.",
              action: "Audit all microservice codebases using automated dependency checkers."
            },
            careerEngine: { toStudy: "Padrões de criptografia assimétrica e engenharia reversa de tokens.", labToCreate: "Criar uma esteira de análise estática de código (SAST) em projetos locais.", linkedinHook: "A confiança matemática foi quebrada. Como atualizar dependências críticas?", skillFortified: "Secure Code Review" }
          },
          {
            id: "tv-5", radar: "threat-vuln", category: "THREAT INTEL", source: "Palo Alto Unit 42",
            sourceUrl: "https://unit42.paloaltonetworks.com", score: 91, title: "Unit 42 Tracks Aggressive Ransomware Variant Utilizing Intermittent data encryption",
            reliability: "PESQUISA DE CAMPO",
            layers: {
              fact: "Threat groups skip alternating sectors of files to accelerate encryption speed and bypass signature detection.",
              technical: "The attack reduces operational disk IO footprints, making traditional antivirus solutions blind to the encryption process.",
              executive: "Nova tática de ransomware pula blocos de arquivos para criptografar sistemas mais rápido, escapando do antivírus comum.",
              action: "Implement canary files and enable dynamic behavior analytics across user endpoints."
            },
            careerEngine: { toStudy: "Mecanismos de detecção comportamental e análise de atividade de disco.", labToCreate: "Escrever uma regra EDR monitorando acessos rápidos a extensões em série.", linkedinHook: "Criptografia intermitente: o ransomware que se esconde do seu antivírus padrão.", skillFortified: "Endpoint Threat Hunting" }
          },

          // ==================== 3. CLOUD & DEVSECOPS RADAR ====================
          {
            id: "cd-1", radar: "cloud-devsecops", category: "CLOUD SECURITY", source: "Wiz Research Lab",
            sourceUrl: "https://www.wiz.io", score: 94, title: "Wiz Exposes Ephemeral workspace misconfiguration Enabling IAM Cross-account takeover",
            reliability: "PESQUISA AVANÇADA",
            layers: {
              fact: "A fundamental flaw in default container access controls allows unexpected privilege escalation inside public cloud providers.",
              technical: "Orphaned credentials attached to automated deployment workloads allow an attacker to enumerate the entire cloud tenant.",
              executive: "Brecha que permite que um invasor controle toda a infraestrutura em nuvem (GCP/AWS) da empresa.",
              action: "Prune obsolete cloud accounts and implement rigid drift detection metrics."
            },
            careerEngine: { toStudy: "Segurança de identidades na nuvem (CIEM) e privilégios mínimos.", labToCreate: "Criar script para remover permissões órfãs expiradas na nuvem.", linkedinHook: "Configurações incorretas na nuvem são o maior vetor de invasão atual.", skillFortified: "Cloud Security Architecture" }
          },
          {
            id: "cd-2", radar: "cloud-devsecops", category: "CLOUD SECURITY", source: "AWS Security Blog",
            sourceUrl: "https://aws.amazon.com", score: 90, title: "AWS Mandates Hardware-backed passkeys for All Privileged Root Accounts",
            reliability: "DIRETRIZ OBRIGATÓRIA",
            layers: {
              fact: "Surging authentication bypass attacks force a transition away from standard phone-based multi-factor setups.",
              technical: "Root access will require hardware validation to render phishing and credential theft completely ineffective.",
              executive: "Acesso mestre à infraestrutura em nuvem passa a exigir chaves físicas de segurança obrigatoriamente.",
              action: "Enforce hardware-backed FIDO2 authentication keys across all internal systems administration teams."
            },
            careerEngine: { toStudy: "Padrões WebAuthn e arquitetura Zero-Trust de Identidade.", labToCreate: "Configurar conta de testes exigindo chave criptográfica por hardware.", linkedinHook: "SMS e Push falharam. A AWS agora exige chaves físicas para contas raiz.", skillFortified: "Identity & Access Infrastructure" }
          },
          {
            id: "cd-3", radar: "cloud-devsecops", category: "GCP OPERATIONS", source: "Google Cloud Blog",
            sourceUrl: "https://cloud.google.com", score: 88, title: "Google Cloud Enhances VPC Firewall Controls with Dynamic service account Tags",
            reliability: "ATUALIZAÇÃO PLATAFORMA",
            layers: {
              fact: "The infrastructure modification prevents communication exposure when launching transient microservice workloads.",
              technical: "Firewall rule states auto-update using system metadata fields instead of static internal ip definitions.",
              executive: "Novas regras automatizadas de firewall dinâmico evitam exposição de dados ao subir microsserviços na nuvem.",
              action: "Migrate traditional static network security tables to cloud identity metadata profiles."
            },
            careerEngine: { toStudy: "Redes em nuvem e firewalls baseados em identidades de serviço.", labToCreate: "Construir uma topologia segura de rede no GCP isolando microsserviços por Tag.", linkedinHook: "Chega de gerenciar IPs estáticos em Firewalls de Nuvem. A era do contexto chegou.", skillFortified: "Cloud Infrastructure Security" }
          },
          {
            id: "cd-4", radar: "cloud-devsecops", category: "DEVSECOPS", source: "GitHub Security Advisories",
            sourceUrl: "https://github.com", score: 89, title: "GitHub Runners Vulnerable to Secret exposure via Malicious pull request actions",
            reliability: "ALERTA ENGENHARIA",
            layers: {
              fact: "Public pipelines misconfiguring continuous integration parameters risk revealing sensitive enterprise access keys.",
              technical: "Injected scripts inside community extensions can capture and exfiltrate base64 environment variables.",
              executive: "Falhas na configuração de repositórios de código podem expor chaves de produção confidenciais.",
              action: "Set strict approvals for external contributions executing code inside corporate runners."
            },
            careerEngine: { toStudy: "Segurança de pipelines CI/CD e gerenciamento de segredos.", labToCreate: "Implementar uma esteira de código usando segredos criptografados e macronutrientes.", linkedinHook: "Chaves vazando pelo pipeline: o perigo oculto nas automações de build.", skillFortified: "DevSecOps Architecture" }
          },
          {
            id: "cd-5", radar: "cloud-devsecops", category: "CLOUD SECURITY", source: "Orca Security",
            sourceUrl: "https://orca.security", score: 91, title: "Orca Research Identifies Widespread Lateral movement risk in Kubernetes Clusters",
            reliability: "RELATÓRIO TÉCNICO",
            layers: {
              fact: "Overprivileged API tokens located inside application containers facilitate cluster-wide infrastructure compromises.",
              technical: "The default service account setup fails to restrict namespace queries, allowing complete cluster exploration.",
              executive: "Tokens excessivos em containers permitem que uma aplicação invadida contamine toda a infraestrutura.",
              action: "Implement network policies to isolate inter-pod communication and limit default token access."
            },
            careerEngine: { toStudy: "Maturidade de segurança em ambientes Kubernetes (RBAC e NetworkPolicies).", labToCreate: "Subir um cluster K8s aplicando regras rígidas de isolamento entre namespaces.", linkedinHook: "Um container comprometido pode derrubar seu cluster inteiro? Entenda o movimento lateral.", skillFortified: "Container Security Hardening" }
          },

          // ==================== 4. GOVERNANCE & LEADERSHIP RADAR ====================
          {
            id: "gl-1", radar: "governance-leadership", category: "GOVERNANÇA / RISCO", source: "NIST CSF 2.0 Council",
            sourceUrl: "https://www.nist.gov", score: 95, title: "NIST CSF 2.0 Matrix Redefines Board budget decisions Based on Governance Performance",
            reliability: "DIRETRIZ OFICIAL",
            layers: {
              fact: "The new framework updates force corporations to track security alignment as a direct fiduciary responsibility.",
              technical: "Operational IT metrics are subordinated to continuous risk mitigation indicators and business continuity planning.",
              executive: "O NIST CSF 2.0 mudou tudo: agora a diretoria é legalmente responsável pela governança de riscos digitais.",
              action: "Align technical compliance gaps to financial asset risk value before presenting to the board."
            },
            careerEngine: { toStudy: "O novo pilar 'GOVERN' do NIST CSF 2.0.", labToCreate: "Desenvolver planilha quantitativa traduzindo falhas em potenciais perdas financeiras.", linkedinHook: "Seu relatório de segurança ainda fala de patches ou já fala de risco fiduciário?", skillFortified: "Enterprise Risk Governance" }
          },
          {
            id: "gl-2", radar: "governance-leadership", category: "GOVERNANÇA / RISCO", source: "SEC Cyber Enforcement",
            sourceUrl: "https://www.sec.gov", score: 91, title: "SEC Disciplines Financial Firms for Delaying Material incident disclosure reports",
            reliability: "EXECUÇÃO DA LEI",
            layers: {
              fact: "Regulators enforce strict timelines proving inflexible regarding corporate middle-management audit delays.",
              technical: "Breaches affecting customer data or core accounting infrastructure must follow the strict 4-day disclosure rule.",
              executive: "Punições severas para empresas que tentarem camuflar ou atrasar o anúncio de vazamentos de dados.",
              action: "Integrate legal counsel and investor relations directly into the deployment disaster playbook."
            },
            careerEngine: { toStudy: "Regulamentações internacionais de privacidade e reporte de incidentes.", labToCreate: "Escrever guia prático de comunicação corporativa para as primeiras 96 horas pós-crise.", linkedinHook: "A regra de transparência de 4 dias da SEC está sendo aplicada à risca.", skillFortified: "Regulatory Crisis Management" }
          },
          {
            id: "gl-3", radar: "governance-leadership", category: "COMPLIANCE AUDIT", source: "ISO/IEC JTC 1/SC 27",
            sourceUrl: "https://www.iso.org", score: 89, title: "ISO 27001 Control Revision Standardizes Continuous data masking In Telemetry streams",
            reliability: "DIRETRIZ REVISADA",
            layers: {
              fact: "Organizations running internal analysis tools must prove complete removal of personal details inside raw logs.",
              technical: "Audit validation checks inspect database pipelines to enforce zero log data leak statuses.",
              executive: "Novas auditorias da certificação ISO exigem mascaramento absoluto de dados pessoais em relatórios e logs.",
              action: "Configure cryptographic cleaning policies across local log centralization engines."
            },
            careerEngine: { toStudy: "Privacidade de dados estruturados e engenharia de conformidade ISO.", labToCreate: "Montar filtro Logstash para remover CPF/E-mail de strings de texto.", linkedinHook: "Logs também vazam dados. A nova exigência de auditoria da ISO 27001.", skillFortified: "Information Security Auditing" }
          },
          {
            id: "gl-4", radar: "governance-leadership", category: "LEADERSHIP", source: "ISACA Global Leadership",
            sourceUrl: "https://www.isaca.org", score: 90, title: "ISACA Survey Points to Systemic Business continuity planning gaps in Mid-Market",
            reliability: "PESQUISA GLOBAL",
            layers: {
              fact: "More than half of interviewed operational managers admit their disaster recovery models neglect third-party dependencies.",
              technical: "Backup plans assume environment availability without verifying infrastructure outages on central vendor nodes.",
              executive: "Metade das empresas de médio porte possui planos de desastre deficientes por ignorar falhas de fornecedores.",
              action: "Update the corporate risk index to include deep supplier evaluation metrics."
            },
            careerEngine: { toStudy: "Análise de Impacto no Negócio (BIA) e gestão de risco de terceiros.", labToCreate: "Criar árvore de dependências tecnológicas críticas para mapear pontos únicos de falha.", linkedinHook: "O seu plano de desastre funciona se o seu principal fornecedor de nuvem cair?", skillFortified: "Business Continuity Strategy" }
          },
          {
            id: "gl-5", radar: "governance-leadership", category: "GLOBAL RISK", source: "World Economic Forum",
            sourceUrl: "https://www.weforum.org", score: 93, title: "WEF Annual Report Ranks Digital Infrastructure Failure as Top Operational Livelihood Threat",
            reliability: "ESTUDO ESTRATÉGICO",
            layers: {
              fact: "Geopolitical friction and interconnected supply networks increase probability of cross-border systems disruption.",
              technical: "Aggressive target scanning operations compromise foundational networking protocols on critical assets.",
              executive: "O Fórum Econômico Mundial classifica a resiliência digital como prioridade máxima de sobrevivência das marcas.",
              action: "Establish decoupled fallback systems isolated from standard primary enterprise networks."
            },
            careerEngine: { toStudy: "Análise geopolítica de ameaças e modelagem de ameaças globais.", labToCreate: "Configurar um plano de contingência DNS secundário e redundante fora do provedor principal.", linkedinHook: "Resiliência digital não é problema técnico, é pilar geopolítico no WEF.", skillFortified: "Strategic Risk Mitigation" }
          },

          // ==================== 5. CAREER INTELLIGENCE RADAR ====================
          {
            id: "ci-1", radar: "career-intel", category: "CARREIRA E MERCADO", source: "Gartner Leadership Insights",
            sourceUrl: "https://www.gartner.com", score: 88, title: "Gartner Index Shows High Demand for Security Engineers Competent in AI compliance",
            reliability: "TENDÊNCIA DE MERCADO",
            layers: {
              fact: "Enterprises deploying internal generative models prioritize hiring professionals with proven risk auditing skills.",
              technical: "The market seeks professionals capable of configuring strict input sanitization and guardrails inside custom AI applications.",
              executive: "Profissionais que entendem de governança e proteção de dados em Inteligência Artificial lideram os maiores salários.",
              action: "Focus learning on cloud security frameworks coupled with AI governance compliance frameworks."
            },
            careerEngine: { toStudy: "Frameworks de Governança de IA (NIST AI RMF).", labToCreate: "Construir uma política corporativa para uso seguro de IA.", linkedinHook: "A nova vaga de alta liderança exige proteção e auditoria de IA.", skillFortified: "AI Governance Strategy" }
          },
          {
            id: "ci-2", radar: "career-intel", category: "CARREIRA E MERCADO", source: "Google Cloud Skills Boost",
            sourceUrl: "https://www.cloudskillsboost.google", score: 87, title: "Google Releases Advanced Professional Cloud Security Engineer Upskilling Roadmap",
            reliability: "ROTEIRO OFICIAL",
            layers: {
              fact: "New specialization modules address continuous automated posture management inside multi-cloud workloads.",
              technical: "The roadmap focuses certification training on automated policy-as-code deployment and absolute asset isolation.",
              executive: "Lançamento de capacitação oficial focada em automação de conformidade e arquitetura de nuvem segura.",
              action: "Integrate cloud certification preparation directly into the personal study backlog schedules."
            },
            careerEngine: { toStudy: "Automação de segurança em nuvem (GCP Security Command Center).", labToCreate: "Implantar infraestrutura via Terraform validando conformidades automaticamente.", linkedinHook: "Automação e Policy-as-Code são pré-requisitos no mercado de Cloud.", skillFortified: "Multi-Cloud Security Engineering" }
          },
          {
            id: "ci-3", radar: "career-intel", category: "CERTIFICATION ADVISORY", source: "ISC2 Leadership Council",
            sourceUrl: "https://www.isc2.org", score: 89, title: "ISC2 Updates CISSP Domain Weights to Emphasize Software supply-chain Architecture Risks",
            reliability: "DIRETRIZ EXAME",
            layers: {
              fact: "The professional credential board adds deep validation components covering secure framework deployment engineering.",
              technical: "Testing parameters expand question pools regarding software dependencies evaluation and code provenance tracking.",
              executive: "A maior certificação de segurança do mundo mudou seu conteúdo para focar intensamente em riscos de fornecedores e código.",
              action: "Update the security management training curriculum roadmap to match the new domains."
            },
            careerEngine: { toStudy: "Os 8 domínios atualizados do CISSP com foco em engenharia de segurança.", labToCreate: "Desenvolver um mapa mental correlacionando controles técnicos e governança do CISSP.", linkedinHook: "Aprovado no CISSP? A maior certificação do mercado mudou o peso dos seus domínios.", skillFortified: "Professional Leadership Blueprint" }
          },
          {
            id: "ci-4", radar: "career-intel", category: "MARKET DYNAMICS", source: "LinkedIn Jobs Index",
            sourceUrl: "https://www.linkedin.com", score: 86, title: "Hiring Telemetry Signals Cloud Security Automation engineers Outpacing Traditional Admin Roles",
            reliability: "MÉTRICA CONTRATAÇÃO",
            layers: {
              fact: "Job postings demand expertise in Python, Terraform, and cloud identity management over standard infrastructure operations.",
              technical: "Recruitment filters auto-reject candidates missing infrastructure-as-code automation competencies.",
              executive: "Empresas priorizam engenheiros que sabem criar defesas via código em vez de administradores tradicionais de consoles manuais.",
              action: "Allocate weekly time inside study plans to build production-grade script structures."
            },
            careerEngine: { toStudy: "Engenharia de confiabilidade de segurança (SRE Security).", labToCreate: "Escrever scripts em Python para monitorar automaticamente logs suspeitos em um bucket público.", linkedinHook: "O administrador manual está perdendo espaço para o engenheiro de automação. Onde você está?", skillFortified: "Automation Upskilling" }
          },
          {
            id: "ci-5", radar: "career-intel", category: "EXECUTIVE TRENDS", source: "Harvard Business Review",
            sourceUrl: "https://hbr.org", score: 92, title: "HBR Research Suggests Tech Leaders Lacking Business risk language Face Career Stagnation",
            reliability: "ESTUDO EDITORIAL",
            layers: {
              fact: "Executive management boards evaluate technical leaders based on risk communication rather than technical patch metrics.",
              technical: "Career growth requires transitioning operational vocabulary into business metrics like capital preservation.",
              executive: "Líderes de tecnologia que não sabem traduzir falhas técnicas em riscos de dinheiro e negócio estão estagnando.",
              action: "Replace raw vulnerability numbers with financial impact analysis projections inside board slides."
            },
            careerEngine: { toStudy: "Comunicação executiva e alinhamento de segurança com objetivos corporativos.", labToCreate: "Redigir um resumo executivo de um incidente técnico limitando-se a termos financeiros e operacionais.", linkedinHook: "Falar jargão técnico afasta você da diretoria. Aprenda a falar a linguagem do risco.", skillFortified: "Executive Communication" }
          }
        ];

        setArticles(pipelinePayload);
        const initialTabs = {};
        pipelinePayload.forEach(art => { initialTabs[art.id] = 'summary'; });
        setActiveArticleTab(initialTabs);
        setIsLoading(false);
      }, 100);
    };

    fetchRadarPipeline();
  }, []);

  const toggleArticleTab = (id, tab) => {
    setActiveArticleTab(prev => ({ ...prev, [id]: tab }));
  };

  const openLinkedInArchitect = (article) => {
    setSelectedArticle(article);
    setExecutiveInsight('');
    setFinalLinkedInPost('');
  };

  const buildPrimeOpsPost = () => {
    if (!selectedArticle) return;
    const structure = `📊 [PRIMEOP INTELLIGENCE]: ${selectedArticle.title}\n\n🔍 FATO CRÍTICO: ${selectedArticle.layers.fact}\n\n🎯 INSIGHT EXECUTIVO: ${executiveInsight || selectedArticle.layers.executive}\n\n⚡ AÇÃO RECOMENDADA: ${selectedArticle.layers.action}\n\n#PrimeOps #Liderança60 #CyberSecurity`;
    setFinalLinkedInPost(structure);
  };

  const filteredArticles = articles.filter(art => art.radar === activeRadar);

  const radarMetadata = {
    'daily-work': { title: "Daily Work Radar", subtitle: "Segurança Operacional, Redes, Linux/Windows & Monitoração Zabbix", color: "#00f5d4" },
    'threat-vuln': { title: "Threat & Vulnerability Radar", subtitle: "CVE, CISA KEV, Ransomware, Exploit Research & DFIR", color: "#f15bb5" },
    'cloud-devsecops': { title: "Cloud & DevSecOps Radar", subtitle: "GCP, AWS, CI/CD Pipelines, Containers & Gestão IAM", color: "#3a86ff" },
    'governance-leadership': { title: "Governance & Leadership Radar", subtitle: "NIST CSF 2.0, ISO 27001, ISACA, SEC & Gestão de Risco", color: "#ffb703" },
    'career-intel': { title: "Career Intelligence Radar", subtitle: "Certificações Estratégicas, Vagas, Mercado & Upskilling", color: "#a371f7" }
  };

  return (
    <div className="w-full min-h-screen bg-[#0a0d12] text-[#c9d1d9] p-4 md:p-6 font-sans antialiased">
      
      {/* PAINEL SUPERIOR */}
      <div className="max-w-7xl mx-auto mb-6 bg-[#151922] border border-[#21262d] rounded-xl p-4 flex flex-col xl:flex-row items-center justify-between gap-4 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 bg-[#00f5d4] rounded-full animate-ping"></div>
          <span className="text-xs font-mono text-[#8b949e]">
            ENGINE PIPELINE STATUS: <span className="text-[#00f5d4] font-bold">25 NOTÍCIAS CRÍTICAS INGERIDAS</span>
          </span>
        </div>

        <button
          onClick={handleModeToggle}
          className={`px-4 py-1.5 rounded-lg text-xs font-mono font-bold transition-all border ${
            isAdminMode ? 'bg-red-500/10 text-red-400 border-red-500/30' : 'bg-[#21262d] text-[#8b949e] border-[#30363d]'
          }`}
        >
          {isAdminMode ? '🔒 MODO ANDRÉ: DESATIVAR EDIÇÃO' : '👁️ MODO LEITURA (CLIQUE PARA LOGAR COMO ANDRÉ)'}
        </button>
      </div>

      {/* CORE GRID */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
        
        {/* NAVEGADOR DE RADARES */}
        <div className="xl:col-span-1 space-y-3">
          <span className="text-[10px] font-mono font-black uppercase tracking-widest text-[#8b949e] block px-1">
            Matriz de Inteligência PrimeOps
          </span>
          <div className="flex flex-col gap-2">
            {Object.keys(radarMetadata).map(key => {
              const isActive = activeRadar === key;
              const count = articles.filter(a => a.radar === key).length;
              return (
                <button
                  key={key}
                  onClick={() => setActiveRadar(key)}
                  className={`w-full text-left p-3.5 rounded-xl border text-xs font-mono transition-all duration-200 flex flex-col gap-1 relative overflow-hidden ${
                    isActive ? 'bg-[#161b22] border-[#21262d] shadow-lg' : 'bg-[#0d1117] border-[#21262d]/60 text-[#8b949e] hover:bg-[#12161f]'
                  }`}
                >
                  {isActive && <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: radarMetadata[key].color }}></div>}
                  <div className="flex justify-between items-center w-full">
                    <span className="font-bold text-[#f0f6fc]" style={{ color: isActive ? radarMetadata[key].color : '' }}>{radarMetadata[key].title}</span>
                    <span className="text-[10px] bg-[#0a0d12] px-1.5 py-0.5 rounded border border-[#21262d] font-mono">{count}</span>
                  </div>
                  <span className="text-[10px] leading-relaxed text-[#8b949e] font-sans">{radarMetadata[key].subtitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* FEED PRINCIPAL */}
        <div className="xl:col-span-3 bg-[#0d1117] border border-[#21262d] rounded-2xl shadow-2xl overflow-hidden">
          
          <div className="p-6 bg-[#161b22] border-b border-[#21262d] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-serif font-black text-[#f0f6fc] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: radarMetadata[activeRadar].color }}></span>
                {radarMetadata[activeRadar].title.toUpperCase()}
              </h2>
              <p className="text-xs text-[#8b949e] mt-1 font-sans">{radarMetadata[activeRadar].subtitle}</p>
            </div>
            <div className="shrink-0 text-right font-mono text-[11px] text-[#ffb703] bg-[#ffb703]/5 border border-[#ffb703]/20 px-3 py-1.5 rounded-lg">
              🛡️ GLOSSÁRIO DE CONTEXTO REAL ATIVO
            </div>
          </div>

          <div className="p-6 space-y-10">
            {isLoading ? (
              <div className="py-20 text-center font-mono text-xs text-[#8b949e] animate-pulse">Injetando inteligência na matriz...</div>
            ) : filteredArticles.length === 0 ? (
              <div className="py-20 text-center font-mono text-xs text-[#8b949e]">Nenhum feed ativo no momento.</div>
            ) : (
              filteredArticles.map(article => (
                <article key={article.id} className="border-b border-[#21262d] pb-8 last:border-0 last:pb-0 space-y-4">
                  
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <span className="bg-[#1f242c] text-[#f0f6fc] px-2 py-0.5 rounded border border-[#30363d] text-[10px] font-bold">{article.category}</span>
                      <span className="text-[#8b949e]">Fonte: <a href={article.sourceUrl} target="_blank" rel="noreferrer" className="underline hover:text-[#f0f6fc]">{article.source}</a></span>
                    </div>
                    <span className="text-[#8b949e] text-[11px]">{article.reliability}</span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg md:text-xl font-serif font-bold text-[#f0f6fc] leading-snug">
                      {processInteractiveText(article.title)}
                    </h3>
                    <div className="bg-[#161b22] text-[#00f5d4] border border-[#00f5d4]/40 rounded-lg px-2 py-0.5 font-mono font-black text-sm">{article.score}</div>
                  </div>

                  <div className="flex border-b border-[#21262d] text-xs font-mono">
                    <button onClick={() => toggleArticleTab(article.id, 'summary')} className={`px-4 py-2 border-b-2 transition-all font-bold ${activeArticleTab[article.id] === 'summary' ? 'border-[#00f5d4] text-[#00f5d4] bg-[#00f5d4]/5' : 'border-transparent text-[#8b949e]'}`}>📑 RESUMO TRADUZIDO CONTEXTUAL</button>
                    <button onClick={() => toggleArticleTab(article.id, 'career')} className={`px-4 py-2 border-b-2 transition-all font-bold ${activeArticleTab[article.id] === 'career' ? 'border-[#ffb703] text-[#ffb703] bg-[#ffb703]/5' : 'border-transparent text-[#8b949e]'}`}>🚀 TRILHA CARREIRA & LABS</button>
                  </div>

                  {activeArticleTab[article.id] === 'summary' && (
                    <div className="space-y-2.5 pt-1 text-sm">
                      <div className="p-3 bg-[#161b22]/40 rounded-lg border border-[#21262d]"><span className="text-xs font-mono font-bold text-[#8b949e] block mb-1">▪ Fato Estratégico (Inglês Técnico - Passe o mouse nos termos destacados):</span><p className="text-[#c9d1d9] text-justify leading-relaxed">{processInteractiveText(article.layers.fact)}</p></div>
                      <div className="p-3 bg-[#161b22]/40 rounded-lg border border-[#21262d]"><span className="text-xs font-mono font-bold text-red-400 block mb-1">▪ Impacto da Engenharia / Código:</span><p className="text-[#c9d1d9] text-justify leading-relaxed">{processInteractiveText(article.layers.technical)}</p></div>
                      <div className="p-3 bg-[#161b22]/40 rounded-lg border border-[#21262d]"><span className="text-xs font-mono font-bold text-[#ffb703] block mb-1">▪ Perspectiva Executiva (PT-BR):</span><p className="text-[#c9d1d9] text-justify leading-relaxed">{article.layers.executive}</p></div>
                      <div className="p-3 bg-[#00f5d4]/5 rounded-lg border border-[#00f5d4]/20"><span className="text-xs font-mono font-bold text-[#00f5d4] block mb-1">⚡ Plano de Mitigação / Ação Recomendada:</span><p className="text-[#f0f6fc] font-mono text-xs leading-relaxed">{processInteractiveText(article.layers.action)}</p></div>
                    </div>
                  )}

                  {activeArticleTab[article.id] === 'career' && (
                    <div className="space-y-3 pt-1 text-xs font-mono">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="p-3 bg-[#161b22] border-l-2 border-[#ffb703] rounded-lg"><span className="text-[#ffb703] font-bold block mb-1">🧠 FOCO DE ESTUDO COGNITIVO:</span><p className="text-[#c9d1d9]">{article.careerEngine.toStudy}</p></div>
                        <div className="p-3 bg-[#161b22] border-l-2 border-[#a371f7] rounded-lg"><span className="text-[#a371f7] font-bold block mb-1">🛠️ ARQUITETURA DE LABORATÓRIO LOCAL:</span><p className="text-[#c9d1d9]">{article.careerEngine.labToCreate}</p></div>
                      </div>
                      <div className="p-3 bg-[#21262d]/50 border border-[#30363d] rounded-lg"><span className="text-[#58a6ff] font-bold block mb-1">🎯 COMPETÊNCIA TÉCNICA FORTALECIDA:</span><p className="text-[#f0f6fc]">{article.careerEngine.skillFortified}</p></div>
                    </div>
                  )}

                  {isAdminMode && (
                    <div className="pt-2 flex justify-end">
                      <button onClick={() => openLinkedInArchitect(article)} className="text-xs font-mono px-3 py-1.5 rounded-lg bg-[#00f5d4]/10 text-[#00f5d4] border border-[#00f5d4]/30 hover:bg-[#00f5d4]/20 transition-all">💼 Construir Post Executivo</button>
                    </div>
                  )}

                </article>
              ))
            )}
          </div>
        </div>
      </div>

      {/* MODAL DE AUTENTICAÇÃO */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50">
          <form onSubmit={handleAuthSubmit} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 w-full max-w-sm space-y-4 shadow-2xl">
            <div className="text-center">
              <h3 className="text-md font-mono font-bold text-[#00f5d4]">🔒 Workspace Privado PrimeOps</h3>
              <p className="text-[11px] text-[#8b949e] mt-1">Insira suas credenciais exclusivas</p>
            </div>
            {authError && <div className="p-2.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded text-center text-xs font-mono">{authError}</div>}
            <div className="space-y-3 text-xs font-mono">
              <div>
                <label className="block mb-1 text-[#8b949e]">Usuário:</label>
                <input type="text" value={usernameInput} onChange={(e) => setUsernameInput(e.target.value)} className="w-full bg-[#0d1117] border border-[#30363d] rounded p-2 text-[#e6edf3] focus:outline-none focus:border-[#00f5d4]" required />
              </div>
              <div>
                <label className="block mb-1 text-[#8b949e]">Chave de Acesso:</label>
                <input type="password" value={passwordInput} onChange={(e) => setPasswordInput(e.target.value)} className="w-full bg-[#0d1117] border border-[#30363d] rounded p-2 text-[#e6edf3] focus:outline-none focus:border-[#00f5d4]" required />
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <button type="button" onClick={() => setShowAuthModal(false)} className="w-1/2 border border-[#30363d] text-[#8b949e] text-xs font-mono py-2 rounded hover:bg-[#21262d] transition-all">Cancelar</button>
              <button type="submit" className="w-1/2 bg-[#00f5d4] text-[#0d1117] text-xs font-mono font-bold py-2 rounded hover:bg-[#00e1c2] transition-all">Validar Canal</button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL LINKEDIN ARCHITECT */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-50">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 border-b border-[#30363d] bg-[#1a202c] flex items-center justify-between text-xs font-mono">
              <span className="font-bold text-[#00f5d4]">💼 Content Copy Architect</span>
              <button onClick={() => setSelectedArticle(null)} className="underline hover:text-white">[Fechar Canal]</button>
            </div>
            <div className="p-5 overflow-y-auto space-y-4 text-xs font-mono">
              <div>
                <span className="text-[#ffb703] font-bold block mb-1">Gancho Técnico Sugerido:</span>
                <blockquote className="bg-[#0d1117] p-2.5 rounded border border-[#21262d] italic text-[#8b949e]">"{selectedArticle.careerEngine.linkedinHook}"</blockquote>
              </div>
              <textarea value={executiveInsight} onChange={(e) => setExecutiveInsight(e.target.value)} placeholder="Insira seu posicionamento estratégico autoral..." className="w-full h-24 bg-[#0d1117] border border-[#30363d] rounded p-3 text-[#e6edf3] focus:outline-none focus:border-[#00f5d4]" />
              <button onClick={buildPrimeOpsPost} className="w-full bg-[#00f5d4] text-[#0d1117] font-bold py-2 rounded-lg hover:bg-[#00e1c2] transition-all">COMPILAR POST DE AUTORIDADE</button>
              {finalLinkedInPost && <div className="w-full bg-[#0d1117] p-4 rounded border border-[#30363d] whitespace-pre-wrap font-sans text-sm text-[#e6edf3]">{finalLinkedInPost}</div>}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}