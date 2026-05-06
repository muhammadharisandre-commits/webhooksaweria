const express = require('express');
const axios = require('axios');
const app = express();

// Middleware untuk membaca JSON dari Saweria
app.use(express.json());

// --- GANTI BAGIAN INI DENGAN DATA KAMU ---
const ROBLOX_API_KEY = "n5OhVprMYk2zstwrzRi/YNNgInVW2ZI2nkCHe6r2vC4Rs0VSZXlKaGJHY2lPaUpTVXpJMU5pSXNJbXRwWkNJNkluTnBaeTB5TURJeExUQTNMVEV6VkRFNE9qVXhPalE1V2lJc0luUjVjQ0k2SWtwWFZDSjkuZXlKaGRXUWlPaUpTYjJKc2IzaEpiblJsY201aGJDSXNJbWx6Y3lJNklrTnNiM1ZrUVhWMGFHVnVkR2xqWVhScGIyNVRaWEoyYVdObElpd2lZbUZ6WlVGd2FVdGxlU0k2SW00MVQyaFdjSEpOV1dzeWVuTjBkM0o2VW1rdldVNU9aMGx1VmxjeVdra3libXREU0dVMmNqSjJRelJTY3pCV1V5SXNJbTkzYm1WeVNXUWlPaUk0TmpNek5USTNNVEF4SWl3aVpYaHdJam94TnpjNE1EY3pOalEzTENKcFlYUWlPakUzTnpnd056QXdORGNzSW01aVppSTZNVGMzT0RBM01EQTBOMzAuQnYwMHlURzNGUnM3ZGdpcWpZVjdJN0pvMDRJeGVvY3RYWXBOM0pnU0VZaEZ4SDVHNlZuREg2bGNVUHowRURscmUyMXg2aFdVNE1QM1dzWV9VR2Fkd1BFc19NT21FYVhwRnBpWWpXN2tpZHZhQkt4QkZLY3BtcnlDMElJX2lwdjZQX1dKZXRBOVlNU3ZNWUJUZ2ttWWU3M09WMVJHYTdUYno3Q3V1M3VacVBJY2ZRb2ZLMkc4UlRaR2tqZ2pmOEdVVlFTeGFObEJha1lyY1I0UWNWZUE4YzFUWVk0NTJaNk9VczBCcFlTbkVpN1lJUW91UG5KRUJCbE1mWXlVQV9hM2lvbnJXX1k4VmhEejdBdE1saVYyb29sWmZnMVZTYTVxV1p6VmdUZGRFY3VfY3QtME1aMG5IUG9NR0Y1U2kwMW1RelU0enJEa3MtTE1vS0ZFYUFDNHdB";
const UNIVERSE_ID = "10006280551";
const TOPIC = "SaweriaDonation"; // Nama jalur komunikasi
// -----------------------------------------

app.post('/saweria-webhook', async (req, res) => {
    const donasi = req.body; 
    
    // Saweria mengirim banyak data, kita ambil yang penting saja
    const messageToSend = JSON.stringify({
        donatur: donasi.donator_name || "Anonim",
        jumlah: donasi.amount_raw || 0,
        pesan: donasi.message || ""
    });

    try {
        // Mengirim data ke Roblox lewat Open Cloud
        await axios.post(
            `https://apis.roblox.com/messaging-service/v1/universes/${UNIVERSE_ID}/topics/${TOPIC}`, 
            { message: messageToSend },
            {
                headers: {
                    'x-api-key': ROBLOX_API_KEY,
                    'Content-Type': 'application/json'
                }
            }
        );
        res.status(200).send("Notifikasi sukses dikirim ke Roblox!");
    } catch (error) {
        console.error("Gagal mengirim ke Roblox:", error.response ? error.response.data : error.message);
        res.status(500).send("Gagal meneruskan webhook");
    }
});

// Menjalankan server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server webhook menyala di port ${PORT}`));
