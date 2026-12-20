// Source-specific preliminary wiring data; not a complete pinout or physical connector view.
window.PASSAT_B6_ADDITIONAL={
  "scope": "VW Passat B6 3C",
  "status": "partial_secondary_source",
  "source": "https://forum.vwpassat.nl/index.php?/topic/43657-stroomloopschema-pinbezetting-gateway/=",
  "sourceNote": "Multiple source-specific partial variants; verify exact VIN, wiring edition and hardware revision before use.",
  "variants": [
    {
      "module": "J533",
      "connector": "T20e",
      "variant": "Passat B6 3C5 circa 2006, 20-pin Gateway; preliminary",
      "pins": [
        {
          "pin": 1,
          "assignment": "Питание +12 В через SB15/SB24",
          "color": "rt/ws"
        },
        {
          "pin": 2,
          "assignment": "LIN-шина, соединение B698",
          "color": "bl/vi"
        },
        {
          "pin": 4,
          "assignment": "Соединение с блоком ELV J764, T10k/8 (только B6 Gateway)",
          "color": "rt/gn"
        },
        {
          "pin": 5,
          "assignment": "CAN комфорт Low (B406)",
          "color": "or/br"
        },
        {
          "pin": 6,
          "assignment": "CAN силовой агрегат Low (B391)",
          "color": "or/br"
        },
        {
          "pin": 8,
          "assignment": "CAN приборная панель Low",
          "color": "br"
        },
        {
          "pin": 9,
          "assignment": "CAN диагностика Low",
          "color": "or/br"
        },
        {
          "pin": 10,
          "assignment": "CAN infotainment Low (B421)",
          "color": "or/br"
        },
        {
          "pin": 11,
          "assignment": "Масса (соединение 400)",
          "color": "br"
        },
        {
          "pin": 13,
          "assignment": "Связь с приборной панелью (до октября 2008; уточнить)",
          "color": "bl/ge"
        },
        {
          "pin": 14,
          "assignment": "Клемма 75 через SC7",
          "color": "sw/vi"
        },
        {
          "pin": 15,
          "assignment": "CAN комфорт High (B397)",
          "color": "or/gn"
        },
        {
          "pin": 16,
          "assignment": "CAN силовой агрегат High (B384)",
          "color": "or/sw"
        },
        {
          "pin": 18,
          "assignment": "CAN приборная панель High",
          "color": "ge"
        },
        {
          "pin": 19,
          "assignment": "CAN диагностика High",
          "color": "or/sw"
        },
        {
          "pin": 20,
          "assignment": "CAN infotainment High (B415)",
          "color": "or/vi"
        }
      ]
    },
    {
      "module": "J519",
      "connector": "T52c",
      "variant": "Passat B6, wiring diagram No.40/4; partial CAN connections",
      "source": "https://www.motor-talk.de/forum/aktion/Attachment.html?attachmentId=803632#page=4",
      "pins": [
        {
          "pin": 15,
          "assignment": "CAN-комфорт High к J533 T20e/15",
          "color": "or/gn"
        },
        {
          "pin": 16,
          "assignment": "CAN-комфорт Low к J533 T20e/5",
          "color": "or/br"
        }
      ]
    },
    {
      "module": "J519",
      "connector": "T52a",
      "variant": "Passat B6, wiring diagram No.1/7; lighting switch inputs",
      "source": "https://www.motor-talk.de/forum/aktion/Attachment.html?attachmentId=805480#page=7",
      "pins": [
        {
          "pin": 17,
          "assignment": "Выключатель заднего противотуманного света NSL",
          "color": "sw/gr"
        },
        {
          "pin": 18,
          "assignment": "Дневной свет TFL",
          "color": "sw"
        },
        {
          "pin": 19,
          "assignment": "Габариты 58",
          "color": "gr/gn"
        },
        {
          "pin": 20,
          "assignment": "Автоматический свет AUTO",
          "color": "vi"
        },
        {
          "pin": 21,
          "assignment": "Противотуманные фары NL",
          "color": "ws/ge"
        },
        {
          "pin": 22,
          "assignment": "Головной свет 56",
          "color": "ws/sw"
        }
      ]
    },
    {
      "module": "J519",
      "connector": "T52b",
      "variant": "Passat B6, wiring diagram No.1/7; partial",
      "source": "https://www.motor-talk.de/forum/aktion/Attachment.html?attachmentId=805480#page=7",
      "pins": [
        {
          "pin": 24,
          "assignment": "Соединение с T6dh/2",
          "color": "gn/sw"
        }
      ]
    },
    {
      "module": "J386",
      "connector": "T20g",
      "variant": "Passat B6, door control unit, market and model-year dependent",
      "source": "https://fixmycarinfo.com/wp-content/uploads/2024/10/VW-Passat-B6-From-November-2004-%E2%80%93-Wiring-Diagrams.pdf",
      "pins": [
        {
          "pin": 8,
          "assignment": "CAN-комфорт High",
          "color": "or/gn"
        },
        {
          "pin": 9,
          "assignment": "CAN-комфорт Low",
          "color": "or/br"
        }
      ]
    },
    {
      "module": "J387",
      "connector": "T20h",
      "variant": "Passat B6, door control unit, market and model-year dependent",
      "source": "https://fixmycarinfo.com/wp-content/uploads/2024/10/VW-Passat-B6-From-November-2004-%E2%80%93-Wiring-Diagrams.pdf",
      "pins": [
        {
          "pin": 8,
          "assignment": "CAN-комфорт High",
          "color": "or/gn"
        },
        {
          "pin": 9,
          "assignment": "CAN-комфорт Low",
          "color": "or/br"
        }
      ]
    }
  ]
};
