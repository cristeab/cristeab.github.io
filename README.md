<section class="opening">
  <div class="opening-copy">
    <h1>Independent software, <em>in motion.</em></h1>
    <p class="opening-lede">Open-source work and notes from the intersection of software development, signal processing and networking.</p>
  </div>
  <a class="project-preview" href="{{ '/assets/images/homepage-preview.png' | relative_url }}" data-preview-open aria-haspopup="dialog" aria-controls="project-image-dialog">
    <img src="{{ '/assets/images/homepage-preview.png' | relative_url }}" alt="">
    <span class="project-preview-title">Air Quality Dashboard</span>
  </a>
  <dialog class="project-image-dialog" id="project-image-dialog" aria-label="Full-size Air Quality Dashboard screenshot">
    <img src="{{ '/assets/images/homepage-preview-full.png' | relative_url }}" alt="Screenshot of the Air Quality Dashboard showing air-quality readings and sensor measurements.">
  </dialog>
</section>

<section class="featured-release" id="updates" aria-labelledby="latest-release-title">
  <div class="section-id">01 / NOW</div>
  <div class="release-copy">
    <div class="release-heading">
      <h2 id="latest-release-title"><a href="https://github.com/cristeab/aq_dashboard">Air Quality Dashboard v3.1.0</a></h2>
      <time class="release-date" datetime="2026-11-28">28 Nov 2026</time>
    </div>
    <p>Configurable WHO UV Index and Sensirion VOC Index profiles, dashboard panels, settings, and notifications. Updated AQI and comfort profiles, including Korea C24E averaging and revised official thresholds. Improved mobile dashboard layout and settings/notifications pages.</p>
    <a class="text-link" href="https://github.com/cristeab/aq_dashboard">Open the project</a>
  </div>
</section>

<section class="recent-updates" aria-labelledby="recent-updates-title">
  <div class="section-head">
    <span class="section-id">02 / LOG</span>
    <h2 id="recent-updates-title">Earlier updates</h2>
  </div>
  <ul class="update-list">
    <li class="update-item">
      <time datetime="2026-11-21">21 Nov 2026</time>
      <div>
        <h3><a href="https://github.com/cristeab/aq_dashboard">Air Quality Dashboard v3.0.0</a></h3>
        <p>Added a login page for authenticated access. Added a settings page for configuring monitoring profiles, sensor-health monitoring, language, theme, temperature units, color scheme, and dust-sensor visibility. Added a graphical visualization of the Thom discomfort index.</p>
      </div>
    </li>
    <li class="update-item">
      <time datetime="2026-07-15">15 Jul 2026</time>
      <div>
        <h3><a href="https://github.com/cristeab/aq_dashboard">Air Quality Dashboard v2.2.0</a></h3>
        <p>Added the Thom discomfort index, improved the notifications panel, and introduced internationalization support.</p>
      </div>
    </li>
  </ul>

  <details class="archive">
    <summary>Browse the complete update archive</summary>
    <div class="archive-content">
      <section class="archive-year" aria-labelledby="archive-2026">
        <h3 id="archive-2026">2026</h3>
        <ul class="update-list">
          <li class="update-item">
            <time datetime="2026-06-19">19 Jun 2026</time>
            <div>
              <h4><a href="https://github.com/cristeab/EvidentaFiscala/releases/tag/v1.2.432">FiscalRecords v1.2.432</a></h4>
              <p>Add a Claude AI assistant skill to compute the three annual fiscal obligations for a Romanian Persoană Fizică Autorizată (PFA): income tax, CAS and CASS. The associated <a href="https://github.com/cristeab/EvidentaFiscala/wiki/Claude-Skill">Wiki page</a> has more details.</p>
            </div>
          </li>
          <li class="update-item">
            <time datetime="2026-06-16">16 Jun 2026</time>
            <div>
              <h4><a href="https://github.com/cristeab/EvidentaFiscala/releases/tag/v1.2428">FiscalRecords v1.2.428</a></h4>
              <p>Add toolbar button to change the rows order, the table is correctly refreshed when a new row is added.</p>
            </div>
          </li>
          <li class="update-item">
            <time datetime="2026-06-15">15 Jun 2026</time>
            <div>
              <h4><a href="https://github.com/cristeab/aq_dashboard">Air Quality Dashboard v2.1.0</a></h4>
              <p>Improved page layout for both desktop and mobile. Nginx acts as a reverse proxy to enable SSL and customize the server URL.</p>
            </div>
          </li>
          <li class="update-item">
            <time datetime="2026-06-02">2 Jun 2026</time>
            <div>
              <h4><a href="https://github.com/cristeab/EvidentaFiscala/releases">FiscalRecords v1.2.418</a></h4>
              <p>Released with support for macOS, Windows and Linux. Ledgers can be automatically backed up into a git repository and the exchange rates are taken from official servers.</p>
            </div>
          </li>
          <li class="update-item">
            <time datetime="2026-01-01">1 Jan 2026</time>
            <div>
              <h4><a href="https://github.com/cristeab/aq_dashboard">Air Quality Dashboard</a></h4>
              <p>Add support for Winsen ZE07 sensor to read Carbon Monoxide (CO) concentration in PPM.</p>
            </div>
          </li>
        </ul>
      </section>

      <section class="archive-year" aria-labelledby="archive-2025">
        <h3 id="archive-2025">2025</h3>
        <ul class="update-list">
          <li class="update-item">
            <time datetime="2025-12-29">29 Dec 2025</time>
            <div>
              <h4><a href="https://github.com/cristeab/aq_dashboard">Air Quality Dashboard</a></h4>
              <p>Add support for Renesas ZMOD4510 sensor to read Ozone (O3) and Nitrate Dioxide (NO2) concentrations in PPB.</p>
            </div>
          </li>
          <li class="update-item">
            <time datetime="2025-11-23">23 Nov 2025</time>
            <div>
              <h4><a href="https://github.com/cristeab/aq_dashboard">Air Quality Dashboard</a></h4>
              <p>Add support for Airthings Corentium Home 2 such that Radon data can be read over Bluetooth Low Energy (BLE) link and shown in real time.</p>
            </div>
          </li>
          <li class="update-item">
            <time datetime="2025-11-15">15 Nov 2025</time>
            <div>
              <h4><a href="https://github.com/cristeab/aq_dashboard">Air Quality Dashboard</a></h4>
              <p>The user interface is reorganized such that air pollutants are grouped in the right column and the environment parameters in the left column. The sensor service is restarted automatically if no data is read from the sensor within a defined interval. Add support for the most important air pollutants.</p>
            </div>
          </li>
          <li class="update-item">
            <time datetime="2025-08-31">31 Aug 2025</time>
            <div>
              <h4><a href="https://github.com/cristeab/aq_dashboard">Air Quality Dashboard</a></h4>
              <p>Implemented a notification system for real-time sensor data monitoring. Notifications are triggered when a sensor value falls within a defined interval and are displayed in a notifications dropdown accessed via the notifications button.</p>
            </div>
          </li>
          <li class="update-item">
            <time datetime="2025-05-04">4 May 2025</time>
            <div>
              <h4><a href="https://github.com/cristeab/aq_data_analysis">Air Quality Data Analysis</a></h4>
              <p>Python script for the analysis of historical Air Quality (AQ) data provided by the <a href="https://github.com/cristeab/aq_dashboard">Air Quality Dashboard</a> project.</p>
            </div>
          </li>
          <li class="update-item">
            <time datetime="2025-04-20">20 Apr 2025</time>
            <div>
              <h4><a href="https://github.com/cristeab/aq_dashboard">Air Quality Dashboard</a></h4>
              <p>Development platform for air quality monitoring. Multiple sensors are used to monitor the air quality and other environmental parameters: air quality sensors, noise sensor, temperature/pressure/humidity sensor. The sensors can be connected on USB ports of a PC running Debian.</p>
            </div>
          </li>
          <li class="update-item">
            <time datetime="2025-03-02">2 Mar 2025</time>
            <div>
              <h4><a href="https://github.com/cristeab/aq_dashboard">Air Quality Dashboard</a></h4>
              <p>Web server for presenting the air quality data obtained from a pair of sensors.</p>
            </div>
          </li>
          <li class="update-item">
            <time datetime="2025-02-15">15 Feb 2025</time>
            <div>
              <h4><a href="https://github.com/cristeab/plantower">10 minutes Air Quality Index (AQI) Computation</a></h4>
              <p>Python scripts for reading data from multiple air quality sensors in passive mode and computing the AQI.</p>
            </div>
          </li>
        </ul>
      </section>

      <section class="archive-year" aria-labelledby="archive-2024">
        <h3 id="archive-2024">2024</h3>
        <ul class="update-list">
          <li class="update-item">
            <time datetime="2024-10-01">1 Oct 2024</time>
            <div>
              <h4><a href="https://github.com/cristeab/EvidentaFiscala/releases">FiscalRecords v1.1.169</a></h4>
              <p>Released with support for macOS and Windows.</p>
            </div>
          </li>
        </ul>
      </section>
    </div>
  </details>
</section>

<section class="collections" aria-label="Projects and writing">
  <section class="collection" id="projects" aria-labelledby="projects-title">
    <h2 id="projects-title">Open-source work</h2>
    <p>Projects in air-quality monitoring, fiscal records, and communications.</p>
    <ul class="collection-list">
      <li><a href="https://github.com/cristeab/aq_dashboard">Air Quality Dashboard</a></li>
      <li><a href="https://github.com/cristeab/EvidentaFiscala">FiscalRecords</a></li>
      <li><a href="https://github.com/cristeab/bcphone">BCPhone</a></li>
    </ul>
    <a class="text-link" href="{{ '/projects.html' | relative_url }}">Browse all projects</a>
  </section>
  <section class="collection" id="articles" aria-labelledby="articles-title">
    <h2 id="articles-title">Writing and research</h2>
    <p>Articles on software engineering, networking, and signal processing.</p>
    <ul class="collection-list">
      <li><a href="https://cristeab.medium.com/building-an-air-quality-monitoring-station-ba74098f0528">Building an Air Quality Monitoring Station</a></li>
      <li><a href="https://medium.com/@cristeab/it-library-for-numerical-simulations-905a7bf442ff">IT++ Library for Numerical Simulations</a></li>
    </ul>
    <a class="text-link" href="{{ '/articles.html' | relative_url }}">Browse all articles</a>
  </section>
</section>

<section class="profile-details" id="about" aria-labelledby="research-title">
  <h2 id="research-title">Background and research</h2>
  <p>I am a developer and maintainer for several <a href="{{ '/projects.html' | relative_url }}">open-source projects</a>, and I write <a href="{{ '/articles.html' | relative_url }}">articles on software engineering topics</a>.</p>
  <p>As a PhD student, my research interests were related to digital signal processing and its application to multiple access systems. Samples of my work as a researcher can be found <a href="https://sites.google.com/site/cristeab/">here</a>.</p>
</section>

<section class="subscribe-section" id="subscribe" aria-labelledby="subscribe-title">
  <div>
    <h2 id="subscribe-title">Subscribe</h2>
    <p>Stay informed about new releases.</p>
  </div>
  <div class="subscribe-panel">
    <form class="subscribe-form" action="https://api.follow.it/subscription-form/ZzJqYmhoaHpjbklKNkt6dVhBZkduOWZpMUtlQURZN3RoRCthb2JYaVFTRGQ0eGQxdFJ4bVFmMzFuRXhzdEE2djBWcVJjODZRWk80MFZMa1dmS1NvVzh5M0NyRUFYL3oya3d3Q3pmZEEyMEtkWFQyN1daQ29OWnN2WkNlUTRpYjh8K1Ayems5clp0S1g0dkVTOXJlVE44dHdTTzFJcW91MEpZaXlDcStGSU4vWT0=/21" method="post">
      <label class="visually-hidden" for="subscription-email">Email address</label>
      <input id="subscription-email" type="email" name="email" autocomplete="email" required placeholder="Enter your email">
      <button type="submit">Subscribe</button>
    </form>
    <a class="provider-credit" href="https://follow.it">Powered by follow.it</a>
  </div>
</section>
