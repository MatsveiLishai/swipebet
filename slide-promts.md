Сгенерируй мне компонент Slide, он должен принимать на вход проп слайда, этот слайд это унифицированный контракт, который может быть betVideo а может betBanner. UI-ем компонент должен быть похож на типичный рилс или шортс, на слайде должно быть отобрежена информация о счете, и выводить только два, исхода события где в первостепенную очередь выводиться выйгрышь, и второстепенно коэфициент. В конечном итоге контракт slide будет получатся неким мапером из контракта который я тебе скидываю:
{
  "event": {
    "type": "tennis",
    "league": "ATP, Wimbledon",
    "teams": {
      "home": {
        "name": "Djokovic",
        "id": 3001
      },
      "away": {
        "name": "Federer",
        "id": 3002
      }
    },
    "start_time": "2025-10-11T14:00:00+01:00",
    "video": {
      "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      "type": "youtube",
      "loop_start_time_code": "00:00:30",
      "loop_end_time_code": "00:01:30"
    }
  },
  "markets": [
    {
      "id": "set_handicap",
      "name": "Set handicap",
      "selections": [
        {
          "id": 3003,
          "name": "Djokovic -1.5",
          "odds": 2.40
        },
        {
          "id": 3004,
          "name": "Federer +1.5",
          "odds": 1.55
        }
      ]
    },
    {
      "id": "total_games",
      "name": "Total games",
      "selections": [
        {
          "id": 3005,
          "name": "Over 38.5",
          "odds": 1.90
        },
        {
          "id": 3006,
          "name": "Under 38.5",
          "odds": 1.90
        }
      ]
    },
    {
      "id": "3rd_set_djokovic_total",
      "name": "3rd set - Djokovic total",
      "selections": [
        {
          "id": 3007,
          "name": "Over 5.5",
          "odds": 1.75
        },
        {
          "id": 3008,
          "name": "Under 5.5",
          "odds": 2.05
        }
      ]
    },
    {
      "id": "1st_set_federer_total",
      "name": "1st set - Federer total",
      "selections": [
        {
          "id": 3009,
          "name": "Over 5.5",
          "odds": 1.85
        },
        {
          "id": 3010,
          "name": "Under 5.5",
          "odds": 1.95
        }
      ]
    }
  ]
},
Подготовь план реализации