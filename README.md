# Chirp: black hole collider

An interactive simulator of merging black holes and neutron stars. Choose two masses and a distance, or pick a real event, press **Collide**, and watch the two objects spiral together while you hear the gravitational-wave signal.

**Live:** https://gianlucainguglia.eu/bh-waveform-applet/

## What it does

- **Sky view:** the two objects orbit, bend the light of the stars behind them, and merge into one remnant. Sizes are to scale with each other.
- **Sound:** the waveform is played as audio. Heavy systems are shifted up in pitch so that they are audible; the shift can be switched off.
- **Trace:** the strain over time, with the played part highlighted.
- **Results:** final mass and spin, radiated energy, peak luminosity, ringdown frequency, peak strain at Earth, redshift, and the growth of the horizon area.
- **Real events:** GW150914, GW170817, GW190521, GW231123, GW250114.
- **Tilt:** changes the viewing angle of the orbit and the strain that reaches the observer.
- **Detector:** shows which part of the signal lies in band for LIGO (above 20 Hz) or the Einstein Telescope (above 3 Hz), and how long each detector can follow it.

## Install on a phone

<img src="qr.png" alt="QR code for gianlucainguglia.eu/bh-waveform-applet" width="180">

Scan the code to open the app. It can be installed and then works offline.

- **Android:** tap **Install** in the bar that appears in the app, then confirm.
- **iPhone and iPad:** tap Share → *Add to Home Screen*. Apple does not allow a web page to start the installation itself.
- **Laptop (Chrome or Edge):** the same **Install** button appears.

## Physics, and its limits

This is an outreach tool, not an analysis code.

- The inspiral uses the leading-order (Newtonian quadrupole) frequency evolution.
- Final mass, final spin, and ringdown frequency and damping come from published fits to numerical-relativity simulations of non-spinning binaries.
- The remnant is drawn with the Kerr horizon size for its mass and spin.
- Light bending uses a point-lens approximation, not ray tracing in the Kerr metric.
- Distances are converted to redshift with a flat ΛCDM cosmology.
- Not included: component spins, precession, eccentricity, higher modes, tidal effects in neutron stars, and detector noise.

Event parameters are rounded median values from the LIGO-Virgo-KAGRA publications.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app: layout, physics, graphics (WebGL), audio |
| `manifest.webmanifest` | Name, colours and icons for installation |
| `sw.js` | Offline cache. Raise `VERSION` whenever `index.html` changes |
| `icons/` | App icons |
| `qr.png` | QR code that links to the live app |
There is no build step and there are no dependencies. To run it locally, serve the folder with any static web server, for example `python3 -m http.server`, and open `http://localhost:8000`.

## Author

Gianluca Inguglia, Marietta Blau Institute for Particle Physics, Austrian Academy of Sciences.

