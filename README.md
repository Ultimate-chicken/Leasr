<p align="center">
  <img src="docs/leasr_white.png" alt="Leasr logo" width="220">
</p>
<h1 align="center">Leasr</h1>
 
<p align="center"><b>Rent smart. Live free.</b><br>
A digital-first platform rethinking how students access household appliances and furniture.</p>
<p align="center">
  🌐 <a href="https://&lt;your-username&gt;.github.io/Leasr/">Live website</a> ·
  📄 <a href="presentation/">Presentation</a> ·
  ☕ <a href="app/">Java application</a>
</p>
> Leasr is a hypothetical business created as a university project (April 2025). All products, figures and customer details are fictional.
 
---
 
## The business
 
Our team set out to make buying appliances and furniture more circular and better value for consumers, using efficient business and technical processes. Our ethos is to bring **affordability, availability, flexibility, convenience and trust** to the table.
 
**Leasr is:**
- a digital appliance and furniture rental platform built for **students in temporary housing**
- a **circular economy** solution that promotes reuse, reduces waste and lowers upfront costs
- a flexible, affordable and hassle-free alternative to **buying and reselling** household items
### The problem
 
> *"As an American exchange student coming to Galway, I want to furnish my temporary accommodation quickly and affordably, without the hassle of buying and reselling appliances I'll only need for a few months."*
 
### The solution
 
Students lease what they need for as long as they need it, then return, renew or upgrade. There are three ways to pay:
 
| Option | How it works |
|---|---|
| **Lease** | A deposit plus a lower monthly payment; return the item at the end |
| **Rent-to-own** | Monthly payments with interest; the item is yours at the end |
| **Purchase** | Pay the full price once |
 
### Brand identity
 
- **Mission:** making quality appliances accessible to everyone through affordable leasing, while promoting sustainability and reducing waste.
- **Target audience:** Generation Z consumers who need appliances for short to medium periods and value sustainability, financial flexibility and simple, modern experiences.
- **Logo:** the letters "L" and "r" form the walls of a house that hold up a roof, representing the home. A thin line between them stands for recycling and circularity, and also nods to Amazon's A-to-Z arrow, suggesting a wide product range.
- **Colours:** green for sustainability, growth and harmony. Primary green `#2b743a`, mid green `#d4ede0`, light green `#e9f5e7`.
- **Typography and icons:** Poppins and Material Icons.
The full guidelines are on the website's [brand identity page](https://<your-username>.github.io/Leasr/brand.html).
 
---
 
## What's in this repository
 
```
Leasr/
├── app/            Java leasing system (command line)
├── docs/           Company website, published with GitHub Pages
└── presentation/   Project presentation (PDF)
```
 
### Java application
 
A command-line leasing system. Customers browse products, create an account and sign lease, rent-to-own or purchase contracts. Administrators manage the catalogue and view all contracts.
 
It shows object-oriented design: an abstract `Contract` class extended by `RecurringContract` (→ `Lease`, `RentToOwn`) and `Purchase`, with each contract type calculating its own total cost. It also uses a controller/view split and JUnit tests.
 
**Run it** (Java 11+):
 
```bash
cd app
javac -encoding UTF-8 -d out src/*.java
java -cp out Main
```
 
### Website
 
A seven-page company website in HTML, CSS and JavaScript: home, products with filters and a basket, how it works, about us, brand guidelines, checkout and sign-in. Open `docs/index.html` in a browser, or visit the live site.
 
> The checkout and sign-in pages are for demonstration only. No data is sent or stored, so don't enter real payment details.
 
---
 
## Team
 
| | |
|---|---|
| **Business project** (research, business model, brand, presentation) | Jack, Paul, Max and Noah |
| **Java Application** | Max and Noah |
| **Website** | Max |
 
---
 
## Changelog
 
**04/2025 — Original project**
Business concept, brand identity, presentation, Java application and website created as a university project.
 
**01/12/2026 — Repository update**
- **Website added** to the repository (`docs/`), with these fixes:
  - removed broken placeholder images
  - fixed a JavaScript error on the homepage
  - team photos replaced with initials
- **Java application** (`app/`):
  - added `Main.java` so the program can be run outside of BlueJ
  - fixed crashes when an unknown product or contract ID is entered
  - fixed a crash when a letter is typed at a menu
  - fixed the account menu's "Exit" option also printing "Invalid choice"
  - all input now goes through one shared `Scanner`
  - code moved into `src/` and tests into `test/`
 
---
 
## License
 
Released under the [MIT License](LICENSE).
 
