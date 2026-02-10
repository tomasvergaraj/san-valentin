# 💘 Proyecto Web Interactivo San Valentín (Chat + Botón Escapista + Confetti + Sonidos)

## 🎯 Objetivo
Crear una mini web romántica e interactiva estilo **chat tipo WhatsApp**, donde mi pareja viva una experiencia divertida y emocional que termine en la gran pregunta:

> **¿Quieres ser mi San Valentín? 💖**

Debe ser moderna, animada, con sonidos sutiles y un final espectacular.

---

## 🛠️ Stack Requerido

- React + Vite
- TailwindCSS
- Framer Motion (animaciones)
- canvas-confetti (efecto final)

---

## ✨ Concepto Principal

La web simula una conversación tipo WhatsApp/iMessage:

- Mensajes aparecen progresivamente (como si se escribieran)
- Diseño tipo burbujas de chat
- Fondo romántico suave
- Animaciones delicadas

No se usarán fotos, solo texto y emojis.

---

## 🔊 Sonidos Requeridos (Muy Importante)

Agregar efectos de sonido suaves para mejorar la experiencia:

### 1. Sonido al aparecer cada mensaje
- Un sonido tipo “pop” o “message sent”
- Muy bajito y agradable

Ejemplo:
- `message-pop.mp3`

---

### 2. Sonido de typing antes de cada mensaje
- Un sonido cortito tipo “typing…”
- Se reproduce mientras aparece el indicador de escritura

Ejemplo:
- `typing.mp3`

---

### 3. Sonido divertido cuando el botón “No” se escapa
- Un sonido tipo “boing” o “whoosh”

Ejemplo:
- `boing.mp3`

---

### 4. Sonido final cuando presiona “Sí 💖”
- Algo romántico/feliz tipo “sparkle” o mini fanfarria suave

Ejemplo:
- `success-chime.mp3`

---

### Reglas de Audio
- Los sonidos deben estar en `/public/sounds/`
- Controlar volumen bajo (0.2–0.4)
- No deben sonar agresivos ni molestos
- En mobile: reproducir solo después de interacción inicial (por políticas del navegador)

---

## 📌 Flujo de Pantallas

---

### 1. Pantalla Inicial
Landing simple con:

- Título: “Tengo algo que decirte…”
- Botón: “Entrar 💌”

Al presionar el botón:

✅ habilitar audio (user gesture)  
✅ comenzar experiencia

---

### 2. Simulación de Chat Interactivo

Mensajes aparecen uno por uno con delay, ejemplo:

- “Holaaa 👀”
- “Hoy quería preguntarte algo especial…”
- “He estado pensando…”
- “Y no podía guardármelo más 😳”
- “Porque tú haces mis días más lindos”
- “Así que…”

Antes de cada mensaje:

- Mostrar “typing…” animado
- Reproducir sonido `typing.mp3`
Cuando aparece el mensaje:

- Reproducir `message-pop.mp3`

---

### 3. Pregunta Final

Después del último mensaje aparece:

## “¿Quieres ser mi San Valentín? 💘”

Con dos botones:

- ✅ “Sí 💖”
- ❌ “No 😳”

---

## 😂 Botón que se Escapa

El botón “No” debe ser imposible de presionar:

- Se mueve al pasar el mouse encima
- En mobile cambia de posición al tocarlo

Cada vez que se escapa:

- Reproducir sonido divertido `boing.mp3`

Debe sentirse gracioso, no frustrante.

---

## 🎆 Final con Confetti + Sonido

Cuando presiona “Sí 💖”:

- Explota confetti
- Reproducir sonido final `success-chime.mp3`
- Animación romántica

Mensaje final:

> “Sabía que ibas a decir que sí 😭💖  
> Feliz San Valentín mi amor 🌹”

Botón opcional:

- “Enviar captura 📸”

---

## 🎨 Estilo Visual

Diseño moderno y limpio:

- Mobile first
- Fondo degradado romántico suave
- Burbujas tipo chat reales
- Tipografía bonita
- Minimalista, emocional

---

## 🧱 Requisitos de Código

- Componentes separados:
  - `ChatScreen`
  - `MessageBubble`
  - `TypingIndicator`
  - `FinalQuestion`
  - `useSound` hook

- Mensajes definidos en un array editable
- Animaciones con Framer Motion
- Scroll automático hacia abajo

---

## 🔊 Implementación recomendada de sonidos

Crear un hook reutilizable:

```ts
const playSound = (file: string, volume = 0.3) => {
  const audio = new Audio(`/sounds/${file}`)
  audio.volume = volume
  audio.play()
}
