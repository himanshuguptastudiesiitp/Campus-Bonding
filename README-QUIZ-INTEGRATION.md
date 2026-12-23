# BO CDA 205 Machine Learning Techniques — Campus Bonding quiz

## What's in this release

- `mlt-quiz.html` — one-file, mobile-responsive quiz and last-day revision workspace.
- Exactly 50 syllabus-aligned MCQs in five sections (10 questions each).
- For every question, all four options have an individual rationale: why the correct answer is true and why each distractor is wrong.
- Two modes: **Learning Mode** (instant explanations after choosing) and **Exam Simulation** (no answer reveal until submission).
- Optional 30/45/60-minute practice countdown with auto-submit; untimed is the default.
- Question navigation, section navigation, flag/unflag, clear response, auto-save and resume.
- After submission: marks, percentage, section scores, exact weak topics, what to revise, micro-revision actions and reading pointers.
- **Retry missed questions only** creates a shorter Learning Mode attempt from incorrect and unanswered items.
- Downloadable CSV mistake log; share marks via device share, WhatsApp, or copy; print/save the result and full rationales as PDF.
- Last-day rapid revision desk: key formulas, distinctions, HMM inference, CRF/MEMM, clustering, PCA/Fisher LDA and topic LDA.
- No framework, build step, API key, database or external JavaScript dependency.

## GitHub integration

Your current public repository is `himanshuguptastudiesiitp/Campus-Bonding`, with `index.html` at the root and the live Vercel site at `https://class-info-olive.vercel.app/`.

1. Download the ZIP and extract it.
2. Upload **`mlt-quiz.html`** to the repository root (same level as `index.html` and `campus bonding.png`).
3. Open the existing root `index.html` in GitHub. Locate the `<!-- COMMUNITY FEATURES -->` block, then inside its `<div class="features">` grid, add the card below immediately after the existing **Campus updates** card and before the grid's closing `</div>`.
4. Commit to `main` (or the branch configured in Vercel).
5. When Vercel finishes deploying, visit `https://class-info-olive.vercel.app/mlt-quiz.html`.

### Homepage card snippet

```html
<a class="feature" href="mlt-quiz.html" style="color:inherit;text-decoration:none;">
  <div class="icon" aria-hidden="true">🧠</div>
  <div>
    <strong>Machine Learning Techniques — Exam Prep</strong>
    <small>50 explained MCQs, weak-topic diagnosis, last-day revision and mistake-only retry.</small>
  </div>
</a>
```

Do not replace the whole homepage. Add only this card to the existing feature grid so the other Campus Bonding content remains intact.

## Course-code and faculty accuracy note

The uploaded course outline identifies the subject as **BO CDA 205 — Machine Learning Techniques**. IIT Patna's Autumn 2026 timetable likewise lists **CDA/ACS 205 Machine Learning Techniques** with Dr. Rohit Ahuja; the same timetable lists **CDA/ACS 203 Designs of Algorithms** with Dr. Subhabrata Paul. The quiz therefore uses **CDA 205**, not CDA 203.

Thapar's official CSE faculty directory lists Dr. Rohit Ahuja at Thapar Institute of Engineering and Technology, Patiala, and gives his listed specialization as Access Control Solutions in Cloud Computing. The quiz does not claim to imitate his private exam style or contain instructor-issued questions. It is an independent resource grounded in the uploaded syllabus and learning material.

## Question coverage

1. **Supervised classification:** decision-tree entropy/information gain and Gini, k-NN and scaling, Naive Bayes and smoothing, classification LDA, SVM margins/C/kernel.
2. **Feature selection and dimensionality reduction:** filter/wrapper, forward/backward selection, validation leakage, PCA eigenvalues/explained variance, Fisher LDA and the C−1 bound.
3. **Unsupervised learning:** K-means/WCSS, K-medoids, agglomerative hierarchy and linkage, DBSCAN, Jaccard similarity, silhouette/Davies–Bouldin, EM responsibilities.
4. **Graphical models:** HMM factorization/conditional independence, forward, Viterbi, Baum–Welch, CRF, MEMM, label bias and partition function.
5. **Advanced learning:** semi-supervised learning, cluster assumption, self-training, active learning, uncertainty sampling, query-by-committee and topic-modelling LDA.

## Privacy and limitations

All student data stays in that student's browser `localStorage`; nothing is sent to a server. Sharing is user-initiated. There is no central leaderboard or teacher dashboard. A central leaderboard would require an authenticated backend, database, anti-abuse controls and an explicit privacy policy.

Timer lengths are practice options, not official exam-duration claims. The question set is a study aid, not a prediction or guarantee of what will appear in the examination. Cross-browser behaviour should still be checked on the live deployment after upload.
