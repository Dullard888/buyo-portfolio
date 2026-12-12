[Русский](README.md) · English

# Studio.dev — Developer Portfolio

A Russian-language portfolio with 22 demo websites, project case studies and examples of Telegram and MAX automation. The main site uses HTML, CSS and plain JavaScript.

## Before you begin

On GitHub choose **Code → Download ZIP**. Extract the entire archive. On Windows open the folder containing `index.html`, type `powershell` in the File Explorer address bar and press Enter. Check that `Get-ChildItem` lists that file. If you see only a folder, open it and repeat.

Run the commands in order. If a command fails, stop and check the troubleshooting section below. Use PowerShell on Windows and Bash on Linux.

## Run locally

Open [index.html](index.html) in your browser. No web server, package manager or build step is required. External fonts and some images require internet access.

## Explore the examples

| Demo | Source |
| --- | --- |
| Architecture studio | [architect_mono](examples/architect_mono/) |
| Coffee shop | [coffee_brut](examples/coffee_brut/) |
| Education platform | [eduvista_platform](examples/eduvista_platform/) |
| Hotel | [hotel_velvet](examples/hotel_velvet/) |

The [case studies](cases.html) and [bot projects](bots.html) share the main [stylesheet](styles.css) and [script](script.js).

## Configuration and deployment

No environment variables are required. The [.env.example](.env.example) file documents this. Never put secrets in static assets or a publicly served directory.

The [contact form](contact.html) prepares a message in the browser. The visitor copies it into a messenger and sends it manually. No submission backend is included.

For static hosting, publish the HTML, CSS, JavaScript, images and `examples/` directory together. Keep the relative paths intact, use `index.html` as the entry point and review the public contact links before deployment.

## Ubuntu 24.04 LTS

Start with a clean machine and a user with `sudo` access. Open a terminal or connect over SSH. Copy the HTTPS URL from **Code → HTTPS** on GitHub. Paste it when prompted by `read`. For private repositories use authenticated Git or transfer the extracted folder and skip cloning.

```bash
cat /etc/os-release
sudo apt update
sudo apt install -y git nginx curl
cd ~
read -rp "GitHub HTTPS URL: " REPO_URL
git clone "$REPO_URL" buyo-portfolio
cd buyo-portfolio
ls -a
```

Confirm that `README.md` and `.env.example` appear in the listing. Skip cloning on subsequent runs.

## Deploy on Ubuntu Server 24.04 LTS

Start in the project directory after cloning as described above. Use a dedicated domain or subdomain with an A record pointing to the public IPv4 address. If an AAAA record exists, it must also point here. Allow inbound HTTP and HTTPS. These steps create a new Nginx site. Do not overwrite an existing site.

### 1. Prepare the document root

Copy only public files. The server does not need Python, Node.js or Docker.

```bash
sudo mkdir -p /var/www/studio
sudo cp -R assets examples *.html *.css *.js /var/www/studio/
ls /var/www/studio/index.html
```

### 2. Domain and HTTPS

Enter your domain without the protocol or path. Use one Bash session throughout. Nginx first serves a temporary page. Certbot installs a certificate after verifying the domain.

```bash
sudo apt install -y certbot python3-certbot-nginx
read -rp "Domain: " DOMAIN
getent hosts "$DOMAIN"
sudo mkdir -p /var/www/buyo-portfolio-setup
echo "Setup OK" | sudo tee /var/www/buyo-portfolio-setup/index.html
CONF=/etc/nginx/sites-available/buyo-portfolio
sudo tee "$CONF" >/dev/null <<EOF
server {
    server_name $DOMAIN;
    root /var/www/buyo-portfolio-setup;
    index index.html;
}
EOF
sudo ln -s "$CONF" /etc/nginx/sites-enabled/buyo-portfolio
sudo nginx -t && sudo systemctl reload nginx
curl "http://$DOMAIN/"
```

Expect `Setup OK`. If another site appears, check DNS and the domain before proceeding. Supply an email and follow the Certbot prompts.

```bash
sudo certbot --nginx --redirect -d "$DOMAIN"
sudo nano "$CONF"
```

In the certificate-bearing `server` block find `root /var/www/buyo-portfolio-setup;`. Replace only that line with the following. Preserve the HTTP redirect and the certificate settings.

```nginx
root /var/www/studio;
```

In nano press Ctrl+O, Enter and Ctrl+X. Validate before reloading.

```bash
sudo nginx -t && sudo systemctl reload nginx
curl -I "https://$DOMAIN/"
sudo certbot renew --dry-run
```

Expect **200**. Open the site on a phone, choose a gallery demo and check the form. Messages stay in the browser.

## Updates and troubleshooting

Run `git pull --ff-only` in your checkout or extract the new ZIP separately. Back up the live site, repeat step 1 and verify in a private browser window. Copying leaves obsolete files on the server.

| Problem | Action |
| --- | --- |
| Default Nginx page | Check server_name and DNS |
| Missing styles | Verify filename case and styles.css location |
| Gallery returns 404 | Copy the full examples directory |
| No email | Copy the prepared message manually. There is no mail backend |
