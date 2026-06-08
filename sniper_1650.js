const { chromium } = require('playwright');

const CONFIG = {
    URL: 'exemple.com',
    // TEST : Se lance à la prochaine minute
    TARGET_TIME: { H: 00, M:00, S: 00 },
    QUANTITY: 5,
    USER: {
        FNAME: 'YOUR_NAME',
        LNAME: 'YOUR_LASTNAME',
        EMAIL: 'YOUR_MAIL'
    }
};

async function runTest() {
    console.log("Sniper initialisé...");
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    console.log('' Attente du déclenchement à ${CONFIG.TARGET_TIME.H}:${CONFIG.TARGET_TIME.M}...`);

    const checker = setInterval(async () => {
        const now = new Date();
        if (now.getHours() === CONFIG.TARGET_TIME.H && now.getMinutes() === CONFIG.TARGET_TIME.M) {
            clearInterval(checker);
            console.log(" GO ! Test en cours...");
            
            try {
                await page.goto(CONFIG.URL);
                // On prend une photo pour prouver que ça charge
                await page.screenshot({ path: 'test_live.png' });
                console.log(" Page chargée et capture 'test_live.png' créée !");
                
                // On cherche l'iframe
                const frameElement = await page.waitForSelector('iframe', { timeout: 5000 });
                if (frameElement) console.log(" Iframe Weezevent détectée !");
                
            } catch (e) {
                console.log(" Page chargée, mais l'iframe n'est pas encore active (normal si la vente est fermée).");
            }
            
            await browser.close();
            process.exit();
        }
    }, 1000);
}

runTest();
