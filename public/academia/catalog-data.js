// Política comercial e planejamento. Datas previstas não liberam cursos automaticamente.
export const academyPolicy = {
  version: '1.13',
  timezone: 'America/Sao_Paulo',
  publicationTime: '08:00',
  currency: 'BRL',
  paymentsEnabled: false,
  optionalCertificatePriceCents: 3000,
  scheduledStatus: 'Programado · Em produção',
  plannedAccess: 'Conteúdo e avaliações gratuitos após publicação. Certificado opcional por R$ 30,00 após aprovação e pagamento confirmado.',
  auditAccess: 'Auditor Interno SGI: R$ 499,00, com certificado incluído após aprovação. As leituras atuais são demonstração e piloto.',
  loyaltyMonthlyPriceCents: null,
  billingInterval: 'one_time',
  plans: [
    {id: 'bronze', name: 'Bronze', accessMonths: 1, monthlyPriceCents: 14999, totalPriceCents: 14999, auditorIncluded: false, blocked: true},
    {id: 'prata', name: 'Prata', accessMonths: 6, monthlyPriceCents: 12999, totalPriceCents: 77994, auditorIncluded: true, blocked: false},
    {id: 'ouro', name: 'Ouro', accessMonths: 12, monthlyPriceCents: 9999, totalPriceCents: 119988, auditorIncluded: true, blocked: false}
  ].map(plan => ({
    ...plan, blocked: true, status: 'blocked', billingInterval: 'one_time',
    benefits: plan.auditorIncluded ? ['Auditor Interno SGI'] : [],
    certificateAllowance: null, purchaseEnabled: false,
    automaticRenewal: false, upfrontPayment: true, paymentMethod: 'credit_card'
  })),
  bundle: {status: 'draft', priceCents: null, coverage: null, purchaseEnabled: false}
};
export const scheduledCourses = [
  {
    "id": "qsms-001",
    "title": "5W2H",
    "scheduledDate": "2026-12-02",
    "scheduledAt": "2026-12-02T08:00:00-03:00",
    "status": "published",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false,
    "readerURL": "/academia/cursos/qsms-001/",
    "materialPDF": "/academia/cursos/qsms-001/material.pdf"
  },
  {
    "id": "qsms-002",
    "title": "APR / APP",
    "scheduledDate": "2026-12-03",
    "scheduledAt": "2026-12-03T08:00:00-03:00",
    "status": "published",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false,
    "readerURL": "/academia/cursos/qsms-002/",
    "materialPDF": "/academia/cursos/qsms-002/material.pdf"
  },
  {
    "id": "qsms-003",
    "title": "HAZOP",
    "scheduledDate": "2026-12-04",
    "scheduledAt": "2026-12-04T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-004",
    "title": "HAZID",
    "scheduledDate": "2026-12-05",
    "scheduledAt": "2026-12-05T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-005",
    "title": "Ishikawa - Espinha de Peixe: Fundamentos",
    "scheduledDate": "2026-12-06",
    "scheduledAt": "2026-12-06T08:00:00-03:00",
    "status": "planned",
    "readerURL": "/academia/cursos/qsms-005/previa/leitor/",
    "academicStatus": "pilot-configured",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-006",
    "title": "Árvore dos Porquês: Estrutura e encadeamento causal",
    "scheduledDate": "2026-12-07",
    "scheduledAt": "2026-12-07T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-007",
    "title": "8D",
    "scheduledDate": "2026-12-08",
    "scheduledAt": "2026-12-08T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-008",
    "title": "Árvore de Causas",
    "scheduledDate": "2026-12-09",
    "scheduledAt": "2026-12-09T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-009",
    "title": "Mapa de Processos",
    "scheduledDate": "2026-12-10",
    "scheduledAt": "2026-12-10T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-010",
    "title": "Fluxograma",
    "scheduledDate": "2026-12-11",
    "scheduledAt": "2026-12-11T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-011",
    "title": "Folha de Verificação",
    "scheduledDate": "2026-12-12",
    "scheduledAt": "2026-12-12T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-012",
    "title": "Diagrama de Ishikawa: Aplicação integrada em QSMS",
    "scheduledDate": "2026-12-13",
    "scheduledAt": "2026-12-13T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-013",
    "title": "6 Ms: Método, Máquina, Mão de Obra, Material, Meio Ambiente e Medição",
    "scheduledDate": "2026-12-14",
    "scheduledAt": "2026-12-14T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-014",
    "title": "Diagrama de Pareto",
    "scheduledDate": "2026-12-15",
    "scheduledAt": "2026-12-15T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-015",
    "title": "Histograma",
    "scheduledDate": "2026-12-16",
    "scheduledAt": "2026-12-16T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-016",
    "title": "Diagrama de Dispersão",
    "scheduledDate": "2026-12-17",
    "scheduledAt": "2026-12-17T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-017",
    "title": "Carta de Controle - CEP",
    "scheduledDate": "2026-12-18",
    "scheduledAt": "2026-12-18T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-018",
    "title": "Diagrama de Afinidade",
    "scheduledDate": "2026-12-19",
    "scheduledAt": "2026-12-19T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-019",
    "title": "Diagrama de Relações",
    "scheduledDate": "2026-12-20",
    "scheduledAt": "2026-12-20T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-020",
    "title": "Diagrama de Árvore",
    "scheduledDate": "2026-12-21",
    "scheduledAt": "2026-12-21T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-021",
    "title": "Diagrama de Matriz",
    "scheduledDate": "2026-12-22",
    "scheduledAt": "2026-12-22T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-022",
    "title": "Análise Matricial de Dados",
    "scheduledDate": "2026-12-23",
    "scheduledAt": "2026-12-23T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-023",
    "title": "Diagrama de Processo de Decisão - PDPC",
    "scheduledDate": "2026-12-24",
    "scheduledAt": "2026-12-24T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-024",
    "title": "Diagrama de Setas",
    "scheduledDate": "2026-12-25",
    "scheduledAt": "2026-12-25T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-025",
    "title": "Introdução ao SGQ",
    "scheduledDate": "2026-12-26",
    "scheduledAt": "2026-12-26T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-026",
    "title": "Introdução ao Lean",
    "scheduledDate": "2026-12-27",
    "scheduledAt": "2026-12-27T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-027",
    "title": "Introdução ao Six Sigma",
    "scheduledDate": "2026-12-28",
    "scheduledAt": "2026-12-28T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-028",
    "title": "Melhoria Contínua",
    "scheduledDate": "2026-12-29",
    "scheduledAt": "2026-12-29T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-029",
    "title": "Análise de Causa Raiz",
    "scheduledDate": "2026-12-30",
    "scheduledAt": "2026-12-30T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-030",
    "title": "5 Porquês: Aplicação e verificação de causas",
    "scheduledDate": "2026-12-31",
    "scheduledAt": "2026-12-31T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-031",
    "title": "Brainstorming / Brainwriting",
    "scheduledDate": "2027-01-01",
    "scheduledAt": "2027-01-01T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-032",
    "title": "MASP",
    "scheduledDate": "2027-01-02",
    "scheduledAt": "2027-01-02T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-033",
    "title": "Priorização e Risco",
    "scheduledDate": "2027-01-03",
    "scheduledAt": "2027-01-03T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-034",
    "title": "Matriz GUT",
    "scheduledDate": "2027-01-04",
    "scheduledAt": "2027-01-04T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-035",
    "title": "Matriz de Riscos",
    "scheduledDate": "2027-01-05",
    "scheduledAt": "2027-01-05T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-036",
    "title": "FMEA - PFMEA",
    "scheduledDate": "2027-01-06",
    "scheduledAt": "2027-01-06T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-037",
    "title": "Matriz BCG",
    "scheduledDate": "2027-01-07",
    "scheduledAt": "2027-01-07T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-038",
    "title": "Ciclo PDCA",
    "scheduledDate": "2027-01-08",
    "scheduledAt": "2027-01-08T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-039",
    "title": "DMAIC",
    "scheduledDate": "2027-01-09",
    "scheduledAt": "2027-01-09T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-040",
    "title": "Relatório A3",
    "scheduledDate": "2027-01-10",
    "scheduledAt": "2027-01-10T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-041",
    "title": "Mapeamento e Organização: SIPOC",
    "scheduledDate": "2027-01-11",
    "scheduledAt": "2027-01-11T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-042",
    "title": "Diagrama de Tartaruga",
    "scheduledDate": "2027-01-12",
    "scheduledAt": "2027-01-12T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-043",
    "title": "5S",
    "scheduledDate": "2027-01-13",
    "scheduledAt": "2027-01-13T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-044",
    "title": "Kanban",
    "scheduledDate": "2027-01-14",
    "scheduledAt": "2027-01-14T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  },
  {
    "id": "qsms-045",
    "title": "QFD",
    "scheduledDate": "2027-01-15",
    "scheduledAt": "2027-01-15T08:00:00-03:00",
    "status": "planned",
    "commercialModel": "free_optional",
    "priceCents": 0,
    "certificatePriceCents": 3000,
    "enrollmentEnabled": false
  }
];
export function scheduledDateLabel(date) {
  const [year, month, day] = date.split('-');
  return day + '/' + month + '/' + year;
}

