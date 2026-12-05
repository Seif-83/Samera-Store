# Samira store: run guide

No install needed. It is a plain static site (HTML, CSS, JS).

1. Unzip the folder `samira-store`.
2. Open `config.js` in your editor. Change only these:
   - `whatsappNumber`: country code + number, digits only. Example: 201012345678
   - `price`: the product price
   - `sizes`: edit or remove
   To add a product, copy the product block and add its photo to `images/`.
3. Test: double-click `index.html`, or run `node test.js` in the folder.
4. Deploy to Vercel: drag the `samira-store` folder to vercel.com/new, or run `vercel` inside it. No build settings needed.

Click a product image or name to open its details on a separate page. The "Order on WhatsApp" button opens WhatsApp with the product, size and price filled in. The green icon, bottom right, opens a general chat.
