# **MCA API Providers**

[https\://gemini.google.com/app/7c4444f6f1539562](https://gemini.google.com/app/7c4444f6f1539562)

*User prompt: So, from where i take the api for this application?*

Response: Because the official Ministry of Corporate Affairs (MCA) portal does not provide a free, open public REST API, you get your live CIN/LLPIN data from **third-party KYC/KYB API providers** that integrate with MCA records.

Here are the main options you can sign up for depending on whether you are building a quick MVP or a production app:

### **Best API Providers for CIN & LLPIN Verification**

| Provider | Best For | Key Features & Pricing Model |
| :---- | :---- | :---- |
| **Eko Platform Services** | Solo developers & MVPs | Quick signup with mobile OTP & basic KYC; pay-per-successful-call with no minimum commitment; offers REST APIs and Python/Node.js SDKs. *(Note: LLPIN availability requires contacting them.)* |
| **Decentro** | Production apps & startups | Real-time MCA company master data, director details (DIN/PAN, appointment dates, disqualification status), and charges; typically responds in 2–3 seconds. |
| **Perfios (Perfios Hub)** | Deep financial due diligence | Self-serve sandbox & production keys; goes beyond master data to pull filed documents, parsed financials, charges, and shareholding patterns asynchronously (15 min – 3 hrs) on a usage-based plan. |
| **IDSPay** | Dual CIN \+ LLPIN lookups | Supports both 21-digit CIN and LLPIN out of the box with real-time (\<2s) master data responses and Python/Node.js SDKs. |

### **Practical Steps to Get Started**

> 1. **Start with Mock Mode (₹0 cost):** In the FastAPI build prompt you prepared, your MCAVerificationService adapter already falls back to realistic Mock Mode when MCA\_API\_KEY is empty. Finish building and testing your frontend and backend UI with that first.  
> 2. **Pick a Provider & Get Sandbox Keys:** Once your UI is ready, sign up on a self-serve portal (like **Eko**, **Perfios Hub**, or **Decentro**) to grab your sandbox/test API key.  
> 3. **Plug It into Your .env File:** Add the key to your FastAPI backend environment (MCA\_API\_KEY=...) and map the provider's JSON fields inside mca\_service.py.  
> 4. **Keep Your MongoDB 24-Hour Cache Enabled:** Because most of these providers bill per API call, your MongoDB TTL index (expireAfterSeconds: 86400\) will make sure you don't pay twice when users look up the same CIN or LLPIN within 24 hours.

*(Tip: Before paying for an API, remember that checking a single company manually on mca.gov.in is free—and your app can do the 6-part CIN format decoding 100% locally for zero cost\!)*

Which provider sounds like the best fit for your stage—do you want help writing the mca\_service.py integration snippet for one of them?

---

*User prompt: What is mock mode?*

Response: **Mock Mode** is a built-in "practice mode" for your app that returns **fake, pre-written sample data** instead of making a real call to a paid Ministry of Corporate Affairs (MCA) API.

In the FastAPI build prompt you put together, the MCAVerificationService automatically switches to Mock Mode whenever your MCA\_API\_KEY environment variable is empty or not set.

### **Why It Is Useful**

> * **Zero Cost While Building:** You don't have to sign up for a provider, submit KYC, or pay per API call just to test your React frontend and FastAPI backend.  
> * **Test Every UI State Easily:** Your prompt specifically includes four realistic mock scenarios so you can see how your app looks in every situation:  
  * **Active Listed Company** (green badge)  
  * **Active LLP** (shows the designated partners table instead of the 6-part CIN grid)  
  * **Struck Off Company** (red warning badge)  
  * **Valid-Format-Not-Found CIN** (triggers the 404 CIN\_NOT\_FOUND error state)  
> * **Offline Development:** You can build and test your app locally without worrying about internet drops or third-party API timeouts.

When you're ready to go live with real company data, you simply add your paid provider's key (MCA\_API\_KEY=...) to your .env file, and the app seamlessly switches out of Mock Mode to live lookups.

---

*User prompt: It should pass this, so using mock mode is inappropriate right, or is it right to use, and mock mode is equivalent to just a mere testing, right? but when it comes for deployment, we surely need api, right, for that were should we need to go?*

Response: Let’s break this down directly against the judging criteria in the image you shared.

### **1\. Is Mock Mode inappropriate for this evaluation?**

**No, it is not inappropriate—in fact, it is completely fine for an assignment or evaluation prototype**, *as long as you are transparent about it* and don't try to pass fake data off as live MCA data.

Looking closely at the judging criteria in your screenshot:

> * *"How clear and pleasant it is to use, the first time, with no instructions"*  
> * *"Layout, typography, spacing and colour"*  
> * *"How it looks and works on a phone as well as on a laptop"*  
> * *"What it shows when the input is empty, wrong, or very long"*

Notice that **design, UX, responsiveness, and input/error handling** are the focus here. Mock mode actually helps you nail that last bullet point reliably—so a reviewer clicking your demo can test an empty input, a wrong format, a very long string, a Struck Off company, and an Active company without hitting an API rate limit or needing your paid key.

> * **If you are submitting a demo/prototype:** Keep Mock Mode enabled, show a small, subtle **"Demo / Sample Data"** badge when it's active, and explain in your README.md that it automatically switches to live MCA lookups once MCA\_API\_KEY is added to .env.  
> * **If it is actually going live on filesure.in tomorrow:** Yes, Mock Mode is **only** for development and testing—for real production users (CAs, lawyers, business owners), you **must** plug in a live API.

### **2\. Where do you go for the live API at deployment?**

Since the official **Ministry of Corporate Affairs (mca.gov.in)** portal does not offer a free, open public REST API, you have to sign up with a **third-party KYC/KYB data provider** that fetches MCA V3 Master Data.

The practical providers to go to are:

> * **Eko Platform Services** – Quick signup, pay-per-successful-call, good for MVPs.  
> * **Decentro** – Real-time MCA company master data, director details, and statuses (production-grade).  
> * **Perfios (Perfios Hub)** – Self-serve sandbox and production keys; great if you also need deeper financials and filings.  
> * **IDSPay** – Supports both 21-digit CIN and LLPIN lookups out of the box.

Because your backend wraps the API call inside MCAVerificationService with a **24-hour MongoDB TTL cache**, switching from Mock Mode to any of these providers later just means dropping your paid key into .env (MCA\_API\_KEY=...) and mapping their JSON response fields in mca\_service.py.

Are you submitting this as an assignment/review project (like for filesure.in) or actually deploying it for live paying users? If it's a review submission, I can help you make sure the **empty, wrong, and very long input** states look super clean\!

---

*User prompt: Since it is an interview round to attain the internship, using mock mode is more thn enough, right? so, i can reason the presence of paid only apis and not enough resource to use those api*

Response: Yes, for an **internship interview assignment**, using Mock Mode is **more than enough**—and interviewers actually prefer it when you explain the architectural reasoning clearly. Nobody expects a student or intern candidate to pay out of pocket for commercial KYC/KYB APIs or submit business KYC documents just to complete a take-home task.

Here is how you can frame this in your README.md or during the interview so it sounds like a strong engineering decision rather than a shortcut:

> * **Be upfront about the API constraint:** Explain that the official Ministry of Corporate Affairs (MCA) portal does not provide a free, open public REST API, and third-party providers require paid, usage-based plans and business onboarding.  
> * **Highlight the Adapter Pattern:** Point out that you built a pluggable MCAVerificationService adapter behind a clean interface, so switching from Mock Mode to a live provider (like Decentro, Eko, or Perfios) in production only requires setting MCA\_API\_KEY in .env and mapping the provider's JSON fields—with zero changes to the frontend or controllers.  
> * **Show how Mock Mode improves UX reliability:** Note that your mock dataset intentionally covers real-world edge cases (Active Listed Company, Active LLP, Struck Off Company, and Valid-Format-Not-Found CIN) so reviewers can immediately test every UI state and error badge without hitting rate limits.  
> * **Add a subtle UI indicator:** Put a small, clean **"Demo / Sample Data"** badge on the result card when Mock Mode is active. It shows honesty, attention to detail, and respect for real-world users (CAs, lawyers, and business owners).

Also, remember that your **21-character CIN regex validation, 7-character LLPIN detection, and 6-part CIN format decoder** are 100% real, live, client-and-server logic that needs no external API at all. All the best for your internship round\!

---

*User prompt: Explai how mock mode works elaborately?*

Response: **Mock Mode** is a simulated backend mode built directly into your FastAPI MCAVerificationService adapter. Instead of making an external HTTP call to a paid Ministry of Corporate Affairs (MCA) V3 Data API provider, it returns **realistic, pre-defined JSON payloads** directly from your server code.

### **1\. How It Triggers (The Adapter Pattern)**

Your backend checks whether a real API key is configured in your environment variables:

> * **If MCA\_API\_KEY is empty or missing:** The service automatically runs in **Mock Mode**.  
> * **If MCA\_API\_KEY is set:** The service bypasses Mock Mode and calls the live third-party provider (e.g., Decentro, Eko, Perfios) using httpx.

Because both modes live behind the same MCAVerificationService class and return the **exact same JSON schema**, your React frontend, Pydantic validators, and MongoDB cache never know—or need to care—whether the data came from Mock Mode or a live API.

### **2\. What Happens Step-by-Step When a User Hits "Verify"**

> 1. **Local Validation Still Runs for Real:** Your backend first runs the actual 21-character CIN regex (^\[LU\]\[0-9\]{5}\[A-Z\]{2}\[0-9\]{4}\[A-Z\]{3}\[0-9\]{6}$)or7-characterLLPINregex{(}^{[}A-Z]3-?[0-9]4$), checks the Indian state/UT code, incorporation year (1850 to current year), and ownership code. If the input is invalid, it returns a real 400 INVALID\_LENGTH, 400 INVALID\_FORMAT, or 400 INVALID\_YEAR error before Mock Mode is even touched.  
> 2. **Cache Check Runs for Real:** It checks your MongoDB verified\_entities collection (with the 24-hour TTL index) or the in-memory fallback cache.  
> 3. **Mock Data Lookup:** If it's a cache miss and MCA\_API\_KEY is not set, MCAVerificationService looks up the sanitized CIN/LLPIN in an internal Python dictionary containing realistic sample entities.  
> 4. **Simulated Delay & Response:** Optionally, it can add a tiny artificial delay (e.g., 200–400ms) so your frontend's loading spinner is actually visible during demos.  
> 5. **Caching & Audit Log:** It returns the standardized 200 OK JSON envelope (or 404 CIN\_NOT\_FOUND), caches it in MongoDB for 24 hours, and logs the lookup in audit\_logs just like a production request would.

### **3\. The 4 Scenarios Included in Your Mock Dataset**

Your build specification includes four intentional mock cases so a reviewer or interviewer can test every visual state of your UI:

| Mock Input Type | What the Backend Returns | UI State It Demonstrates |
| :---- | :---- | :---- |
| **Active Listed Company** (e.g., L17110MH1973PLC019786) | Full company profile, status: "Active", RoC, capital, address, and 6-part decoded object | Green status badge \+ 6-part CIN breakdown grid |
| **Active LLP** (e.g., AAA-1234) | entity\_type: "LLP", LLP name, status, RoC, and designated partners list | Designated partners table instead of the 6-part CIN grid |
| **Struck Off Company** | Valid company profile with status: "Struck Off" | Red warning badge and compliance red-flag styling |
| **Valid-Format-Not-Found CIN** | HTTP 404 with code: "CIN\_NOT\_FOUND" | Graceful "not found in MCA records" empty/error state |

### **4\. Why This Is Great Architecture (For Your Interview)**

When explaining Mock Mode to your interviewer, you can highlight three engineering benefits:

> * **Zero Frontend Changes for Production:** Upgrading to live MCA data later only requires adding MCA\_API\_KEY to .env and mapping the provider's JSON response fields inside mca\_service.py.  
> * **Deterministic Testing:** Reviewers can reliably test every success badge, LLP table, and 404 error state without worrying about third-party API downtime, rate limits, or per-call billing.  
> * **Honest UX:** Adding a small **"Demo / Sample Data"** badge in the UI when Mock Mode is active ensures nobody mistakes sample records for live MCA V3 filings.

---

*User prompt: So, to use the mock mode, u need a set of llpin or cin numbers and their relative details, right?*

Response: Yes, exactly. To make Mock Mode work, you just create a small dictionary (or JSON file) inside your backend containing a handful of **CINs and LLPINs along with their matching sample details**.

You don't need thousands of records—just **4 to 5 well-chosen entries** that cover every UI state and edge case your interviewer might test:

> * **1 Active Listed Company** (e.g., L17110MH1973PLC019786 – Reliance Industries Limited) to show the green **Active** badge and the 6-part CIN breakdown grid.  
> * **1 Active Unlisted Private Company** (e.g., a U...PTC... CIN) to show an unlisted company card.  
> * **1 Active LLP** (e.g., AAA-1234) to show the designated partners table instead of the 6-part CIN grid.  
> * **1 Struck Off Company** (with a valid 21-character CIN format) to show the red warning badge and compliance alert styling.  
> * **1 Valid-Format-Not-Found CIN** (not added to your dictionary) so that when someone types a valid-looking CIN that isn't in your mock dataset, your backend returns the real 404 CIN\_NOT\_FOUND error state.

*(Bonus: You can also keep a couple of real public details—like Reliance's CIN and RoC—for realism, while clearly using synthetic names/addresses for the Struck Off and LLP examples and showing a subtle **"Demo / Sample Data"** badge in the UI.)*

Whenever you're ready, I can write that exact mock dictionary and mca\_service.py snippet for you\!

---

*User prompt: So, give me the links of where i can get for mca api ?*

Response: Here are the direct links to the top third-party providers where you can sign up, read the documentation, and get sandbox or production keys for MCA/CIN/LLPIN verification:

> * **Decentro**  
  * **CIN Verification API:** [decentro.tech/api-hub/cin-verification-api](https://decentro.tech/api-hub/cin-verification-api)  
  * **MCA Verification API (supports CIN, DIN, LLPIN, FLLPIN, FCRN):** [decentro.tech/api-hub/mca-verification-api](https://decentro.tech/api-hub/mca-verification-api)  
  * **API Reference / Validate Endpoint Docs:** [docs.decentro.tech/reference/kyc-and-onboarding-api-reference-identities-verification-services-customer-verification-validate-api](https://docs.decentro.tech/reference/kyc-and-onboarding-api-reference-identities-verification-services-customer-verification-validate-api)  
> * **Eko Platform Services (EPS)**  
  * **CIN Verification API (pay-per-call from ₹1.80 \+ GST):** [eps.eko.in/products/cin-verification-api](https://eps.eko.in/products/cin-verification-api)  
  * **All Verification APIs & Pricing:** [eps.eko.in/products](https://eps.eko.in/products)  
> * **Perfios (Perfios Hub)**  
  * **MCA Verification API (deep filings, parsed financials, charges, UBO; includes free sandbox credits):** [perfios.ai/mca-verification-api/](https://perfios.ai/mca-verification-api/)

*(Tip: For your internship interview demo, you can keep these links in your README.md under a "Production API Integration" section to show exactly which provider your MCAVerificationService adapter is ready to plug into once MCA\_API\_KEY is added to .env.)*

---

