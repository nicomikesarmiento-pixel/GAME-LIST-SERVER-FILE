// controllers.js — Totoong PPSSPP Touch Controller Layouts (PSP Analog + D-Pad + △○×□ + L/R)

const CONTROLLER_PROFILES = {
  standard: {
    label: "🎮 PPSSPP Default",
    description: "Totoong PPSSPP Android layout (D-Pad + Analog Stick + △○×□ + L/R)",
    virtualGamepad: [
      // Left & Right Shoulder Triggers (L & R)
      {
        type: "button",
        text: "L",
        id: "l",
        location: "left",
        left: "3%",
        top: "8%",
        size: 56
      },
      {
        type: "button",
        text: "R",
        id: "r",
        location: "right",
        right: "3%",
        top: "8%",
        size: 56
      },

      // PSP Directional Pad (D-Pad) sa itaas-kaliwa
      {
        type: "dpad",
        location: "left",
        left: "4%",
        bottom: "28%",
        size: 118
      },

      // PSP Analog Thumbstick sa ibaba-kaliwa (eksaktong posisyon sa PPSSPP)
      {
        type: "joystick",
        location: "left",
        left: "6%",
        bottom: "6%",
        size: 92,
        input: {
          up: "lstick_up",
          down: "lstick_down",
          left: "lstick_left",
          right: "lstick_right"
        }
      },

      // PSP Face Buttons (△, ○, ×, □) sa kanan
      {
        type: "button",
        text: "△",
        id: "x",
        location: "right",
        right: "13%",
        bottom: "27%",
        size: 54
      },
      {
        type: "button",
        text: "○",
        id: "b",
        location: "right",
        right: "4%",
        bottom: "18%",
        size: 54
      },
      {
        type: "button",
        text: "×",
        id: "a",
        location: "right",
        right: "13%",
        bottom: "9%",
        size: 54
      },
      {
        type: "button",
        text: "□",
        id: "y",
        location: "right",
        right: "22%",
        bottom: "18%",
        size: 54
      },

      // SELECT at START sa gitna sa ibaba
      {
        type: "button",
        text: "SELECT",
        id: "select",
        location: "left",
        left: "36%",
        bottom: "5%",
        size: 44
      },
      {
        type: "button",
        text: "START",
        id: "start",
        location: "right",
        right: "36%",
        bottom: "5%",
        size: 44
      }
    ]
  },

  racing: {
    label: "🏎️ PPSSPP Racing",
    description: "Malaking Analog Stick steering + malaking × (Gas) at □ (Brake) para sa NFS",
    virtualGamepad: [
      {
        type: "button",
        text: "L",
        id: "l",
        location: "left",
        left: "3%",
        top: "8%",
        size: 54
      },
      {
        type: "button",
        text: "R",
        id: "r",
        location: "right",
        right: "3%",
        top: "8%",
        size: 54
      },

      // Malaking Analog Stick para sa smooth steering sa NFS
      {
        type: "joystick",
        location: "left",
        left: "4%",
        bottom: "9%",
        size: 135,
        input: {
          up: "lstick_up",
          down: "lstick_down",
          left: "lstick_left",
          right: "lstick_right"
        }
      },

      // Maliit na D-Pad sa itaas para sa menu navigation
      {
        type: "dpad",
        location: "left",
        left: "4%",
        bottom: "36%",
        size: 88
      },

      // Malaking × (Accelerate/Gas) at □ (Brake)
      {
        type: "button",
        text: "×",
        id: "a",
        location: "right",
        right: "4%",
        bottom: "9%",
        size: 74
      },
      {
        type: "button",
        text: "□",
        id: "y",
        location: "right",
        right: "21%",
        bottom: "9%",
        size: 66
      },
      {
        type: "button",
        text: "○",
        id: "b",
        location: "right",
        right: "5%",
        bottom: "27%",
        size: 56
      },
      {
        type: "button",
        text: "△",
        id: "x",
        location: "right",
        right: "20%",
        bottom: "25%",
        size: 54
      },

      {
        type: "button",
        text: "SELECT",
        id: "select",
        location: "left",
        left: "37%",
        bottom: "5%",
        size: 40
      },
      {
        type: "button",
        text: "START",
        id: "start",
        location: "right",
        right: "37%",
        bottom: "5%",
        size: 40
      }
    ]
  },

  compact: {
    label: "🕹️ PPSSPP Minimal",
    description: "Manipis na PPSSPP overlay para maluwag ang screen",
    virtualGamepad: [
      {
        type: "button",
        text: "L",
        id: "l",
        location: "left",
        left: "3%",
        top: "8%",
        size: 44
      },
      {
        type: "button",
        text: "R",
        id: "r",
        location: "right",
        right: "3%",
        top: "8%",
        size: 44
      },
      {
        type: "joystick",
        location: "left",
        left: "4%",
        bottom: "8%",
        size: 95,
        input: {
          up: "lstick_up",
          down: "lstick_down",
          left: "lstick_left",
          right: "lstick_right"
        }
      },
      {
        type: "button",
        text: "△",
        id: "x",
        location: "right",
        right: "11%",
        bottom: "22%",
        size: 44
      },
      {
        type: "button",
        text: "○",
        id: "b",
        location: "right",
        right: "3%",
        bottom: "15%",
        size: 44
      },
      {
        type: "button",
        text: "×",
        id: "a",
        location: "right",
        right: "11%",
        bottom: "8%",
        size: 44
      },
      {
        type: "button",
        text: "□",
        id: "y",
        location: "right",
        right: "19%",
        bottom: "15%",
        size: 44
      },
      {
        type: "button",
        text: "START",
        id: "start",
        location: "right",
        right: "43%",
        bottom: "5%",
        size: 38
      }
    ]
  }
};

function getDefaultControllerKey(gameTitle) {
  const lower = gameTitle.toLowerCase();
  if (
    lower.includes("nfs") ||
    lower.includes("need for speed") ||
    lower.includes("racing") ||
    lower.includes("gran turismo") ||
    lower.includes("burnout") ||
    lower.includes("midnight") ||
    lower.includes("ridge racer")
  ) {
    return "racing";
  }
  return "standard";
}
