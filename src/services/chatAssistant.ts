export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  suggestedPlan?: string;
  timestamp: number;
}

export interface AssistantResponse {
  reply: string;
  suggestedPlan: string;
}

/**
 * Decoupled assistant service aligned with Codiarg's 5 commercial services.
 * Replace `sendAssistantMessage` with a real AI API call when backend is ready.
 */
export async function sendAssistantMessage(
  prompt: string
): Promise<AssistantResponse> {
  await new Promise((resolve) => setTimeout(resolve, 650));

  const normalized = prompt.toLowerCase();

  if (
    normalized.includes('integr') ||
    normalized.includes('planilla') ||
    normalized.includes('excel') ||
    normalized.includes('crm') ||
    normalized.includes('administraci')
  ) {
    return {
      suggestedPlan: 'Integraciones · Todas tus herramientas hablando entre sí',
      reply:
        'Idea concreta para arrancar hoy: conectamos tu WhatsApp, pagos (MercadoPago/bancos) y planillas o CRM para que cada cobro actualice stock, emita comprobante y te mande un cierre diario sin copiar ni pegar nada a mano. Dejanos tu WhatsApp o email abajo y lo vemos en 15 minutos.',
    };
  }

  if (
    normalized.includes('ia') ||
    normalized.includes('bot') ||
    normalized.includes('whatsapp') ||
    normalized.includes('atenci') ||
    normalized.includes('consulta') ||
    normalized.includes('turno')
  ) {
    return {
      suggestedPlan: 'IA aplicada a negocios · Asistente 24/7',
      reply:
        'Idea concreta para arrancar hoy: implementamos un asistente conectado a tu catálogo o agenda real que responde consultas en menos de 10 segundos, filtra interesados y agenda turnos o envía link de pago las 24 hs — derivando a tu equipo solo los casos complejos. Dejanos tu contacto abajo y lo charlamos.',
    };
  }

  if (
    normalized.includes('infraestructura') ||
    normalized.includes('seguridad') ||
    normalized.includes('caida') ||
    normalized.includes('caída') ||
    normalized.includes('velocidad') ||
    normalized.includes('estabilidad')
  ) {
    return {
      suggestedPlan: 'Infraestructura y seguridad · Sistemas rápidos y estables',
      reply:
        'Idea concreta para arrancar hoy: auditamos tus sistemas actuales, configuramos backups automáticos, monitoreo 24/7 y optimización para que tu operación aguante picos de ventas sin caídas ni pérdida de datos. Dejanos tu WhatsApp o email abajo y coordinamos 15 minutos.',
    };
  }

  if (
    normalized.includes('rubro') ||
    normalized.includes('saas') ||
    normalized.includes('sistema') ||
    normalized.includes('software') ||
    normalized.includes('medida')
  ) {
    return {
      suggestedPlan: 'SaaS vertical · Software pensado para tu rubro',
      reply:
        'Idea concreta para arrancar hoy: diseñamos un tablero a medida de cómo trabaja tu industria (pedidos, stock, turnos o clientes) sin funciones de sobra ni comisiones por venta. Dejanos tu contacto abajo y te mostramos un prototipo inicial.',
    };
  }

  if (
    normalized.includes('automatiz') ||
    normalized.includes('horas') ||
    normalized.includes('repetitiv') ||
    normalized.includes('venta')
  ) {
    return {
      suggestedPlan: 'Automatización empresarial · Menos trabajo manual',
      reply:
        'Idea concreta para arrancar hoy: tomamos la tarea repetitiva que más horas te quita (seguimiento de presupuestos, carga de pedidos o cobranzas) y armamos un flujo automático con alertas en puntos críticos. Dejanos tu WhatsApp o email abajo y charlamos 15 minutos.',
    };
  }

  return {
    suggestedPlan: 'Diagnóstico de cuello de botella',
    reply:
      'Buenísimo. Contame brevemente cuál es hoy la tarea que más tiempo les quita (responder WhatsApp, pasar datos a planillas, seguimiento de ventas o facturación) y te tiro una idea concreta de qué automatizar primero. Si preferís ir directo, dejanos tu WhatsApp abajo.',
  };
}

export async function submitLeadFromChat(payload: {
  prompt: string;
  suggestedPlan: string;
  contact: string;
  channel: 'WhatsApp' | 'Email';
}): Promise<boolean> {
  const response = await fetch(
    'https://formsubmit.co/ajax/jpmedinagomez1@gmail.com',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `Nueva consulta desde Chat Codiarg (${payload.suggestedPlan})`,
        _captcha: 'false',
        _template: 'table',
        'Solución sugerida': payload.suggestedPlan,
        'Canal Preferido': payload.channel,
        Contacto: payload.contact,
        'Cuello de botella': payload.prompt,
      }),
    }
  );

  const result = await response.json();
  return response.ok && (result.success === 'true' || result.success === true);
}
