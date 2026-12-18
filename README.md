# Water Leak Card

[![Release](https://img.shields.io/github/v/release/airox2001/water-leak-card)](https://github.com/airox2001/water-leak-card/releases)
[![License: MIT](https://img.shields.io/github/license/airox2001/water-leak-card)](LICENSE)

A Home Assistant card that watches **every water leak sensor of the house** in one place. Each sensor gets
its own little room with a floor: all calm while it is dry, a **puddle that spreads** with ripples and drops
when water is found. It shows how long ago the leak started, the **batteries**, the sensors that are
**offline**, and it can **shut off the water** with your main valve. It comes in **four styles**:
futuristic, industrial, sport and retro.

![Water Leak Card in its four styles](images/styles.png)

*Italiano più sotto ⬇️*

## What it shows

- A **header** with the overall state:
  - an emblem drawn in the card's style that changes with the state
  - a chip: **Protected** (all dry), **Check** (a sensor offline or a low battery), **Alarm** (water found) or **Offline** (no sensor answers)
  - a headline: *All dry*, *Leak: Washing machine*, *Leaks: Dishwasher, Kitchen sink*, *1 sensor offline* or *Sensors offline*
  - during a leak, a **timer** since the water was found and the time it started (for example *2:14 since detected · at 14:18*)
  - when all is dry, how many sensors there are, and which ones have a **low battery**
- One **tile per sensor**, with:
  - a small room with the appliance it guards: washing machine, dishwasher, sink, boiler, toilet or a pipe
  - the sensor on the floor, with an LED that breathes slowly while all is dry
  - when water is found: a **puddle that spreads** under the appliance, ripples, falling drops, a blinking **!** badge and a red glow around the tile; when it dries again the puddle shrinks away
  - a chip that says **Dry**, **Wet** or **Offline** (offline tiles turn grey, with a no-signal badge)
  - the sensor's **battery** in %, red and blinking when it is low
- An optional **water bar** at the bottom (with the `valve` option): the valve drawn open or closed, the state of the water (*Open*, *Closed*, *Moving*, *Unavailable*) and a button to **shut off the water** or **turn it on again**. The button asks for a second tap to confirm, and during a leak with the water still open it glows red
- Tap a tile to open the usual Home Assistant details of that sensor; tap the emblem or the title for the leaking sensor (or the first one); tap the valve for its details
- A **demo mode** (`demo: true`) that plays a full leak in a 24-second loop, for videos and for trying the card without sensors

![Six sensors with all six drawings, and a leak at the boiler with the water shut off](images/sensors.png)

## The four styles

| `style` | Look |
|---|---|
| `futuristic` | Dark blue grid with cyan neon, neon appliances on a glowing floor grid, a scanning light and violet corner brackets. The emblem is a water drop in a turning ring, with a tick when all is dry |
| `industrial` | Riveted steel, a brass name plate, diamond-plate floors and hazard tape on the walls. The emblem is a warning lamp behind a brass bezel and a cage: green when all is dry, amber for a check, flashing red in alarm. During a leak yellow and black stripes run along the card and around the wet tiles |
| `sport` | Carbon fibre, red and orange racing stripes, kerbs on the walls and slanted chips. The emblem is a race flag: green when all is dry, yellow when something needs a check, red and waving fast during a leak |
| `retro` | Cream enamel and chrome, mint polka-dot wallpaper, a black and white checkered floor and appliances on chrome legs. The emblem is a humidity dial whose needle swings from the dry side to the wet side |

*All the sensors and values in the screenshots are made up.*

## Installation

**Home Assistant Marketplace (2026.11 and newer):** Settings → Marketplace, search for *Water Leak Card* and install it.
If it is not in the catalog yet, use **Add from link** with `https://github.com/airox2001/water-leak-card` (type: Dashboard).

**HACS (2026.10 and older):** HACS → ⋮ → Custom repositories → `https://github.com/airox2001/water-leak-card`, category **Dashboard**, then install *Water Leak Card*.

**Manual:** copy `water-leak-card.js` to `/config/www/` and add the resource `/local/water-leak-card.js` (JavaScript module) in Settings → Dashboards → Resources.

## Configuration

The card is set up in YAML. In a dashboard: Add card → Manual, then paste:

```yaml
type: custom:water-leak-card
style: futuristic        # futuristic, industrial, sport, retro
lang: en                 # it (default) or en
sensors:
  - binary_sensor.washing_machine_leak
  - binary_sensor.dishwasher_leak
  - binary_sensor.kitchen_sink_leak
```

If you pick the card from the card list instead, it starts with up to four of your leak sensors
(`binary_sensor` with device class `moisture`) already filled in, or in demo mode if you have none.

### Card options

| Option | Default | Meaning |
|---|---|---|
| `sensors` | required | List of leak sensors, at least one (not needed with `demo: true`). Each item is an entity id, or an object with the keys in the next table |
| `style` | `futuristic` | `futuristic`, `industrial`, `sport` or `retro` |
| `lang` | `it` | Language of the labels: `it` or `en` |
| `name` | *Water leak guard* (`en`) / *Antiallagamento* (`it`) | Title of the card. `name: ""` hides it |
| `valve` | none | Main water valve. Adds the water bar with the shut-off button. It can be a `valve`, `cover`, `switch`, `input_boolean`, `fan` or `light` entity (any other entity is switched with `homeassistant.turn_on` / `turn_off`) |
| `battery_low` | `20` | A battery in % below this value is shown as low and puts the card in **Check** |
| `demo` | `false` | `true` plays a 24-second leak loop and never calls a service. See *Demo mode* below |

### Sensor options (inside `sensors`)

| Option | Default | Meaning |
|---|---|---|
| `entity` | required | The leak sensor, usually a `binary_sensor` with device class `moisture`. `on` (also `wet`, `detected`, `leak`, `true`) means water; `off` (or `dry`) means dry; anything else, such as `unavailable` or `unknown`, or an entity that does not exist, is shown as **Offline**. Tapping the tile opens its details |
| `name` | the sensor's name, shortened | Name shown on the tile. By default the card takes the sensor's name and drops words such as *leak*, *water*, *moisture*, *flood*, *wet*, *sensor* and *detector* (and the same words in Italian), so *Washing machine leak sensor* becomes *Washing machine* |
| `icon` | guessed from the name | Drawing in the tile: `washer`, `dishwasher`, `sink`, `boiler`, `toilet` or `pipe`. Without it the card looks for words in the entity id and the name (*washing*, *washer*, *laundry*, *dishwasher*, *sink*, *boiler*, *heater*, *toilet*, *wc*, *bidet*, and the Italian ones); if none matches it draws a `pipe` |
| `battery` | found by itself | Battery of the sensor: a sensor in %, a `binary_sensor` (`on` = low), or a sensor with a text state (`low`, `critical` or `empty` = low). `battery: false` hides it. Without this key the card tries `sensor.<name>_battery`, where `<name>` is the sensor's id without the ending `_water_leak`, `_leak`, `_moisture`, `_water`, `_flood` or `_wet` (so `binary_sensor.washing_machine_leak` → `sensor.washing_machine_battery`), then `sensor.<id>_battery`. If neither exists, no battery is shown |

### Full example

```yaml
type: custom:water-leak-card
style: retro
lang: en
name: Water leak guard
battery_low: 20
valve: valve.main_water
sensors:
  - entity: binary_sensor.washing_machine_leak
    name: Washing machine
    battery: sensor.washing_machine_battery
  - entity: binary_sensor.dishwasher_leak
    name: Dishwasher
  - entity: binary_sensor.kitchen_sink_leak
    name: Kitchen sink
    icon: sink
  - entity: binary_sensor.boiler_leak
    name: Boiler
    icon: boiler
  - entity: binary_sensor.bathroom_leak
    name: Bathroom
    icon: toilet
  - entity: binary_sensor.utility_room_leak
    name: Utility room
    icon: pipe
    battery: false
```

### The water valve

```yaml
valve: valve.main_water      # or cover.main_water, switch.water_valve, input_boolean.water_on ...
```

| Valve entity | Water open when the state is | Shut off / turn on calls |
|---|---|---|
| `valve.*` | `open` or `opening` | `valve.close_valve` / `valve.open_valve` |
| `cover.*` | `open` or `opening` | `cover.close_cover` / `cover.open_cover` |
| `switch.*`, `input_boolean.*`, `fan.*`, `light.*` | `on` | `<domain>.turn_off` / `<domain>.turn_on` |
| anything else | `on` | `homeassistant.turn_off` / `homeassistant.turn_on` |

The first tap on the button only arms it (*Tap again to confirm*, for 3 seconds); the second tap sends the command.
While the valve is `opening` or `closing` the card says *Moving*; if it is unavailable the button is greyed out.

### Demo mode

```yaml
type: custom:water-leak-card
style: sport
lang: en
demo: true
valve: valve.demo            # any id: in demo mode the valve is simulated
```

The loop lasts 24 seconds: 7 seconds all dry, then the washing machine leaks for 12 seconds (with `valve`,
the water is shut off 4 seconds after the leak starts), then everything dries again. Without `sensors`
the card shows three made-up sensors (washing machine, dishwasher, sink). With your `sensors` it uses their
names and batteries but ignores their real states, and the leak goes to the washing machine tile (or the
first tile). In demo mode the valve button never calls a service.

### Several cards

```yaml
type: grid
columns: 2
square: false
cards:
  - type: custom:water-leak-card
    name: Kitchen
    style: futuristic
    lang: en
    sensors:
      - binary_sensor.dishwasher_leak
      - binary_sensor.kitchen_sink_leak
  - type: custom:water-leak-card
    name: Laundry
    style: industrial
    lang: en
    sensors:
      - binary_sensor.washing_machine_leak
      - binary_sensor.boiler_leak
```

## Good to know

- The card **shows** leaks and lets you shut off the water by hand. It does not close the valve by itself: for that, make an automation that closes the valve when a leak sensor turns `on`.
- With a `switch` (or `input_boolean`, `fan`, `light`) as valve, the card takes `on` as *water flowing*. If your relay closes the water when it is `on`, wrap it in a template valve first.
- The leak timer counts from the moment the sensor turned wet (its `last_changed`). After a restart of Home Assistant it counts from the restart.
- Layout of the tiles: up to three sensors in one row; four sensors in a 2 × 2 grid (one row of four when the card is about 660 px wide or more); five or more in rows of three. On narrow cards (under about 430 px) there are two tiles per row, and one on very narrow ones. In the sections view the card takes the full width of the section.
- There is no visual editor: options are set in YAML.
- Works with [card-mod](https://github.com/thomasloven/lovelace-card-mod): your styles are kept when the card redraws.
- The tiles, the emblem and the valve button can also be reached with the keyboard (Tab, then Enter or Space).
- With *Reduce motion* turned on in the system, the animations stop.
- The fonts (Orbitron, Rajdhani and Righteous) come from Google Fonts. Without internet the card uses the system fonts.

---

## Italiano

Scheda per Home Assistant che tiene d'occhio **tutti i sensori antiallagamento di casa** in un colpo
d'occhio, in **quattro stili**: futuristico, industriale, sport e retrò.

![Water Leak Card nei quattro stili, con le scritte in italiano](images/styles-it.png)

**Cosa mostra**

- In alto lo stato generale: **Protetto** (tutto asciutto), **Attenzione** (un sensore offline o una batteria scarica), **Allarme** (c'è acqua) o **Offline** (nessun sensore risponde), con il nome dei sensori bagnati e da quanto tempo c'è la perdita
- Una **casella per sensore**, con una stanzetta e l'elettrodomestico che protegge (lavatrice, lavastoviglie, lavandino, caldaia, wc o tubo): asciutta è tranquilla, quando trova acqua si allarga una **pozza** con cerchi e gocce
- L'etichetta **Asciutto / Bagnato / Offline** e la **batteria** del sensore, che diventa rossa e lampeggia quando è scarica
- Con `valve`, la barra dell'**acqua** con il tasto **Chiudi acqua / Apri acqua**: il primo tocco chiede conferma, il secondo manda il comando
- Con `demo: true` fa vedere una perdita finta in un giro di 24 secondi (per i video), senza mai comandare niente
- Toccando una casella si aprono i dettagli del sensore in Home Assistant

**Installazione:** Impostazioni → Marketplace, cerca *Water Leak Card* e installala.
Se non c'è ancora, aggiungila da link (**Add from link**) con `https://github.com/airox2001/water-leak-card` (tipo: Dashboard).
Con HACS (Home Assistant 2026.10 e precedenti): HACS → ⋮ → Repository personalizzati, stesso link, categoria **Dashboard**.

**Configurazione:** nella dashboard Aggiungi scheda → Manuale, poi incolla:

```yaml
type: custom:water-leak-card
style: retro             # futuristic, industrial, sport, retro
valve: valve.acqua_generale
sensors:
  - binary_sensor.lavatrice_perdita
  - binary_sensor.lavastoviglie_perdita
  - entity: binary_sensor.bagno_perdita
    name: Bagno
    icon: toilet
    battery: sensor.bagno_batteria
```

Le scritte sono in italiano; con `lang: en` diventano in inglese. Le altre opzioni (`name`, `battery_low`,
`demo` e, per ogni sensore, `name`, `icon`, `battery`) sono nelle tabelle più sopra.

## License

MIT
