KILT 3.0 – pangaülekandega tellimused
1. Laadi kogu projekti sisu privaatsesse GitHubi reposse. Impordi repo Netlifysse (mitte Drop, sest vaja on serverifunktsioone).
2. Netlify keskkonnamuutujad (Functions): PAYMENT_RECIPIENT, PAYMENT_IBAN, SHOP_EMAIL, SHIPPING_CENTS (nt 350 tähendab 3,50 EUR), ADMIN_PASSWORD (vähemalt 20 märki, unikaalne).
3. Enne avalikku müüki lisa päris fotod, kontaktid, tarnehind, müügi- ja privaatsustingimused; kontrolli konto kasutamise õigust. Avalda tarnehind enne tellimuse esitamist. Testi tellimust ja haldust.
4. Haldus: /admin.html. Makse laekumist kontrollitakse pangast käsitsi. Tellimused salvestatakse Netlify Blobs andmehoidlasse. Automaatne e-post, pangakontroll, laoseis, rämpspäringute kaitse ja pakiautomaadi API pole lisatud. Kliendile kuvatakse maksejuhised ekraanil. Enne päris müüki lisa ka tellimuskinnitus püsival andmekandjal ning andmete säilitamise/kustutamise kord.
