// Preliminary sourced candidate pins. NOT factory verified.
window.PASSAT_B6_ADDITIONAL={
  "scope": "VW Passat B6 3C",
  "status": "partial_secondary_source",
  "source": "https://forum.vwpassat.nl/index.php?/topic/43657-stroomloopschema-pinbezetting-gateway/=",
  "sourceNote": "Community-reported gateway T20e pin assignment for 2006 Passat 3C5; verify with VIN-specific factory wiring before electrical work.",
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
    }
  ]
};
