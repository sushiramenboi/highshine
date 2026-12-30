# High Shine

[Visit highshineinc.com](https://highshineinc.com/) · [Our work](https://highshineinc.com/portfolio.html) · [Request a quote](https://highshineinc.com/contact.html)

High Shine’s website helps Los Angeles residents and businesses compare cleaning services, browse projects by room, and request a quote by phone or email.

[![High Shine homepage with the ZIP code field and Get a quote button](.github/images/homepage.png)](https://highshineinc.com/)

## Preview locally

Open `index.html` in a browser. The site runs on plain HTML, CSS, and JavaScript with no build step, dependencies to install, or database.

For a local server, use Git and Python 3. If you already have a copy, run just the last command from the project folder.

```sh
git clone https://github.com/sushiramenboi/highshine.git
cd highshine
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/). Press `Ctrl+C` in the terminal to stop the server.

## Where to make changes

| Change | File |
| --- | --- |
| Homepage, service cards, cleaning process, and FAQs | [index.html](index.html) |
| Company information and service area | [about.html](about.html) |
| Gallery photos, captions, and room filters | [portfolio.html](portfolio.html) and [room images](assets/img/rooms/) |
| Quote form, service options, and visit frequency | [contact.html](contact.html) |
| Colors, typography, and responsive layout | [assets/css/style.css](assets/css/style.css) |
| Mobile menu, service carousel, gallery viewer, and email draft | [assets/js/main.js](assets/js/main.js) |

- **Services** — Match each card’s `?service=` value to an `<option>` in the quote form. For example, `contact.html?service=deep` selects **Deep cleaning**.
- **Contact details** — Update phone and email links in all four pages. For a new quote recipient, also change `address` inside `setupQuote` in [main.js](assets/js/main.js).

## How quotes work

The homepage passes a five-digit ZIP code or the selected service to the contact page. High Shine confirms coverage, price, and availability directly with the customer.

**Open email draft** prepares a message in the visitor’s email app. **The visitor must send the email.** Visitors who use webmail can choose **Copy request** and paste the text into a new message.

## Check and publish

- Check navigation on desktop and mobile.
- Start a quote with a ZIP code, then try a service card. Verify each fills the expected field.
- Review **Copy request** and the email draft without sending a message.
- Filter the gallery and open a photo. On desktop, use the arrow keys to browse and `Esc` to close.

GitHub Pages publishes the repository root whenever changes reach `main`. Keep [CNAME](CNAME) in the root for the custom domain. Check [GitHub Actions](https://github.com/sushiramenboi/highshine/actions) for the deployment result, then verify [highshineinc.com](https://highshineinc.com/).

## Assets

The [logo](assets/img/shine.svg) and [AI-generated homepage image](assets/img/high-shine.webp) are stored locally. The gallery uses WebP copies of the original project photos. The site bundles [DM Sans](assets/fonts/) under the [SIL Open Font License](assets/fonts/OFL.txt).

The original template’s SCSS, vendor libraries, and PHP form remain in the repository for reference. The current site uses the files listed above.
