const exploreSearch = document.getElementById("exploreSearch");
if (exploreSearch) {
  exploreSearch.addEventListener("input", function () {
    const query = this.value.toLowerCase().trim();
    const searchableItems = document.querySelectorAll(
      "main tbody tr, main ol li, main article li"
    );

    searchableItems.forEach((item) => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(query) ? "" : "none";
    });
  });
}

function loadFooter() {
  const placeholder = document.getElementById("footer-placeholder");
  if (placeholder) {
    placeholder.innerHTML = `
      <footer>
        <!-- <div style="width: 140px;"></div> -->
        <div class="footre-text">
          <p>&copy; 2026 Fat to Fit. General information only, not medical advice. Ask a doctor before starting a new exercise or diet plan.</p>
          <p>Some text was drafted with AI assistance and reviewed by the team. Pictures are original illustrations.</p>
          <p><strong>Our Socials </strong><a href="https://linktr.ee/fattofit" style="color:white;font-size:20px;">FatToFit</a></p>
        </div>
        <a href="index.html">
          <img id="Logo" src="images/logo-1.png" alt="FTF logo" width="140">
        </a>
      </footer>
    `;
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", loadFooter);
} else {
  loadFooter();
}

const ACTIVITY_LEVELS = {
  Resting:  1.2,
  Light:    1.375,
  Moderate: 1.55,
  High:     1.725
};

function calculateBMR(weight, height, age, gender) {
  const base = 10 * weight + 6.25 * height - 5 * age;
  if (gender === "male") return base + 5;
  if (gender === "female") return base - 161;
  return base - 78;
}

const metricsForm = document.getElementById("metricsForm");
if (metricsForm) {
  metricsForm.addEventListener("submit", function (e) {
    e.preventDefault(); // Prevents reloading the page calling the function

    document.getElementById("ErrorWeight").style.display = "none";
    document.getElementById("ErrorHeight").style.display = "none";
    document.getElementById("ErrorAge").style.display = "none";

    const weight = parseFloat(document.getElementById("weight").value);
    const height = parseFloat(document.getElementById("height").value);
    const age    = parseInt(document.getElementById("age").value, 10);
    const gender = document.getElementById("gender").value;

    if (weight < 20 || weight > 400) {
      document.getElementById("ErrorWeight").style.display = "block";
      document.getElementById("ErrorWeight").style.color = "#871d1d";
      document.getElementById("ErrorWeight").textContent = "Weight Invalid (20kg to 400kg)";
      document.getElementById("Errors").style.display = "block";
      document.getElementById("Result").style.display = "none";
    }
    if (height < 120 || height > 220) {
      document.getElementById("ErrorHeight").style.display = "block";
      document.getElementById("ErrorHeight").style.color = "#871d1d";
      document.getElementById("ErrorHeight").textContent = "Height Invalid (120cm to 220cm)";
      document.getElementById("Errors").style.display = "block";
      document.getElementById("Result").style.display = "none";
    }
    if (age < 18 || age > 90) {
      document.getElementById("ErrorAge").style.display = "block";
      document.getElementById("ErrorAge").style.color = "#871d1d";
      document.getElementById("ErrorAge").textContent = "Age Invalid (18 to 90)";
      document.getElementById("Errors").style.display = "block";
      document.getElementById("Result").style.display = "none";
    }

    if ((weight >= 20 && weight <= 400) && (height >= 120 && height <= 220) && (age >= 18 && age <= 90)) {
      let bmr = calculateBMR(weight, height, age, gender);

      for (const [level, multiplier] of Object.entries(ACTIVITY_LEVELS)) {
        document.getElementById(level).textContent =
          Math.round(bmr * multiplier) + " kcal";
      }
      document.getElementById("Errors").style.display = "none";
      document.getElementById("Result").style.display = "block";
    }
  });
}

function Meals()
{
  let reason = document.getElementById("Want").value;
  let output = document.getElementById("SuggestedMeals");
  if (reason === "Gain")
  {
    output.innerHTML = `
      <br>
      <div style="display: flex; align-items: center;">
        <a href="https://www.bbcgoodfoodme.com/recipes/pistachio-pesto-salmon-vegetable-traybake/" style="display: flex;">
          <img src="https://images.immediate.co.uk/production/volatile/sites/30/2024/10/Pistachio-pesto-salmon-and-vegetable-traybake-b42a365.jpg" width="300px">
        </a>
        <div style="margin-left: 30px;">
          <h2>Pistachio pesto salmon & vegetable traybake</h2>
          <div style="display: flex; gap: 40px;">
            <div>
              <p>kcal: 887</p>
              <p>fat: 60g</p>
              <p>saturates: 10g</p>
              <p>carbs: 40g</p>
            </div>
            <div>
              <p>sugars: 0g</p>
              <p>fibre: 11g</p>
              <p>protein: 41g</p>
              <p>salt: 0.43g</p>
            </div>
          </div>
        </div>
      </div>

      <br>
      <div style="display: flex; align-items: center;">
        <a href="https://www.bbcgoodfoodme.com/recipes/quick-chicken-hummus-bowl" style="display: flex;">
          <img src="https://www.bbcgoodfoodme.com/assets/legacy/recipe/recipe-image/2019/02/quick-chicken-and-hummus-bowl.jpg" width="300px">
        </a>
        <div style="margin-left: 30px;">
          <h2>Quick chicken hummus bowl</h2>
          <div style="display: flex; gap: 40px;">
            <div>
              <p>kcal: 779</p>
              <p>fat: 47g</p>
              <p>saturates: 4g</p>
              <p>carbs: 49g</p>
            </div>
            <div>
              <p>sugars: 10g</p>
              <p>fibre: 14g</p>
              <p>protein: 34g</p>
              <p>salt: 1g</p>
            </div>
          </div>
        </div>
      </div>
      <br>
      <div style="display: flex; align-items: center;">
        <a href="https://www.bbcgoodfoodme.com/recipes/crispy-chickpea-stuffed-wraps" style="display: flex;">
          <img src="https://images.immediate.co.uk/production/volatile/sites/30/2025/02/Crispy-chickpea-and-lamb-stuffed-wraps-6d16294.jpg" width="300px">
        </a>
        <div style="margin-left: 30px;">
          <h2>Crispy chickpea stuffed wraps</h2>
          <div style="display: flex; gap: 40px;">
            <div>
              <p>kcal: 768</p>
              <p>fat: 38g</p>
              <p>saturates: 6g</p>
              <p>carbs: 68g</p>
            </div>
            <div>
              <p>sugars: 0g</p>
              <p>fibre: 15g</p>
              <p>protein: 31g</p>
              <p>salt: 3.01g</p>
            </div>
          </div>
        </div>
      </div>
      `;
  }
  else if (reason === "Lose")
  {
    output.innerHTML = `
      <br>
      <div style="display: flex; align-items: center;">
        <a href="https://www.bbcgoodfoodme.com/recipes/honey-harissa-lamb-chops/" style="display: flex;">
          <img src="https://images.immediate.co.uk/production/volatile/sites/30/2023/05/Honey-harissa-lamb-chops-b4c4a9c.jpg" width="300px">
        </a>
        <div style="margin-left: 30px;">
          <h2>Honey harissa lamb chops</h2>
          <div style="display: flex; gap: 40px;">
            <div>
              <p>kcal: 520</p>
              <p>fat: 38g</p>
              <p>saturates: 16g</p>
              <p>carbs: 5g</p>
            </div>
            <div>
              <p>sugars: 0g</p>
              <p>fibre: 1g</p>
              <p>protein: 38g</p>
              <p>salt: 0.4g</p>
            </div>
          </div>
        </div>
      </div>

      <br>
      <div style="display: flex; align-items: center;">
        <a href="https://www.bbcgoodfoodme.com/recipes/hoisin-hot-dogs/" style="display: flex;">
          <img src="https://www.bbcgoodfoodme.com/assets/legacy/recipe/recipe-image/2019/09/hoisin-hot-dogs.jpg" width="300px">
        </a>
        <div style="margin-left: 30px;">
          <h2>Hoisin hot dogs</h2>
          <div style="display: flex; gap: 40px;">
            <div>
              <p>kcal: 406</p>
              <p>fat: 20g</p>
              <p>saturates: 6g</p>
              <p>carbs: 42g</p>
            </div>
            <div>
              <p>sugars: 10g</p>
              <p>fibre: 3g</p>
              <p>protein: 13g</p>
              <p>salt: 1.7g</p>
            </div>
          </div>
        </div>
      </div>
      <br>
      <div style="display: flex; align-items: center;">
        <a href="https://www.bbcgoodfood.com/recipes/berry-protein-smoothie" style="display: flex;">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjc9EFKe39q_c2o5jWsTV0LBhVNQBb3exTJ_eo_fwznA042r8V" width="300px">
        </a>
        <div style="margin-left: 30px;">
          <h2>Banana-berry Protein smoothie</h2>
          <div style="display: flex; gap: 40px;">
            <div>
              <p>kcal: 305</p>
              <p>fat: 4.9g</p>
              <p>saturates: 1.1g</p>
              <p>carbs: 43g</p>
            </div>
            <div>
              <p>sugars: 23g</p>
              <p>fibre: 7g</p>
              <p>protein: 27g</p>
              <p>salt: 0.68g</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }
  else
  {
    output.innerHTML = `
      <br>
      <div style="display: flex; align-items: center;">
        <a href="https://www.bbcgoodfoodme.com/recipes/quinoa-salad-avocado-mayo-and-chicken/" style="display: flex;">
          <img src="https://www.bbcgoodfoodme.com/assets/legacy/recipe/recipe-image/2020/05/hdp-quinoa-salad-440-400.jpg" width="300px">
        </a>
        <div style="margin-left: 30px;">
          <h2>Quinoa salad - avocado mayo and chicken</h2>
          <div style="display: flex; gap: 40px;">
            <div>
              <p>kcal: 507</p>
              <p>fat: 23g</p>
              <p>saturates: 4g</p>
              <p>carbs: 40g</p>
            </div>
            <div>
              <p>sugars: 12g</p>
              <p>fibre: 11g</p>
              <p>protein: 30g</p>
              <p>salt: 0.13g</p>
            </div>
          </div>
        </div>
      </div>

      <br>
      <div style="display: flex; align-items: center;">
        <a href="https://www.bbcgoodfoodme.com/recipes/coriander-salmon-with-curried-quinoa-pomegranate/" style="display: flex;">
          <img src="https://www.bbcgoodfoodme.com/wp-content/uploads/2021/05/coriander-salmon-with-curried-quinoa-pomegranate-1.jpg" width="300px">
        </a>
        <div style="margin-left: 30px;">
          <h2>Coriander salmon</h2>
          <div style="display: flex; gap: 40px;">
            <div>
              <p>kcal: 526</p>
              <p>fat: 19g</p>
              <p>saturates: 3g</p>
              <p>carbs: 42g</p>
            </div>
            <div>
              <p>sugars: 0g</p>
              <p>fibre: 13g</p>
              <p>protein: 39g</p>
              <p>salt: 1.1g</p>
            </div>
          </div>
        </div>
      </div>
      <br>
      <div style="display: flex; align-items: center;">
        <a href="https://www.bbcgoodfoodme.com/recipes/salmon-sweet-potato-coriander-fishcakes-tahini-dressing" style="display: flex;">
          <img src="https://www.bbcgoodfoodme.com/assets/legacy/recipe/recipe-image/2018/10/salmon-sweet-potato-coriander-fishcakes-with-tahini-dressing.jpg" width="300px">
        </a>
        <div style="margin-left: 30px;">
          <h2>Salmon and sweet potato fishcakes</h2>
          <div style="display: flex; gap: 40px;">
            <div>
              <p>kcal: 607</p>
              <p>fat: 36g</p>
              <p>saturates: 6g</p>
              <p>carbs: 32g</p>
            </div>
            <div>
              <p>sugars: 7g</p>
              <p>fibre: 7g</p>
              <p>protein: 35g</p>
              <p>salt: 0.3g</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}