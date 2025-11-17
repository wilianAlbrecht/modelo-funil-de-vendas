// Configuration
        const TOTAL_STEPS = 11;
        let currentStep = 1;

        // Object to store answers
        const answers = {
            sexo: null,
            objetivo: null,
            experiencia: null,
            dias: null,
            lesao: null,
            prepara_comida: null,
            alimentacao: null
        };

        // Initialize: show step 1
        document.addEventListener('DOMContentLoaded', () => {
            showStep(currentStep);
            updateProgress();
        });

        function showStep(n) {
            // hide all
            document.querySelectorAll('.step').forEach(el => el.classList.remove('active'));
            const sel = document.querySelector('.step[data-step="' + n + '"]');
            if (sel) sel.classList.add('active');
            currentStep = n;
            updateProgress();
            // focus for accessibility
            setTimeout(() => {
                const h = sel.querySelector('.question, .title-lg');
                if (h) h.focus?.();
            }, 250);
        }

        function updateProgress() {
            // progress percent based on step index. We want after answering step 1 progress maybe 9% etc.
            const percent = Math.round(((currentStep - 1) / (TOTAL_STEPS - 1)) * 100);
            document.getElementById('progressBar').style.width = percent + '%';
        }

        function selectOption(field, value) {
            // store
            if (field in answers) answers[field] = value;
            // console log for debug
            console.log('Resposta', field, value, answers);
            // advance to next step logic:
            // if currently on step 8, next is step 9 (loading)
            const thisStep = currentStep;
            if (thisStep === 8) {
                goNext(); // will go to step 9
                // start processing delay then show results (step 10)
                setTimeout(() => {
                    showStep(10);
                }, 3200); // 3.2s processing (you can change)
                return;
            }
            // normal next
            goNext();
        }

        function goNext() {
            const next = Math.min(TOTAL_STEPS, currentStep + 1);
            showStep(next);
        }

        function goToStep(n) {
            showStep(n);
        }

        function acceptMainOffer() {
            // Here you can redirect to checkout URL. For now we'll log and simulate redirect
            // console.log('User accepted main offer: ', answers);
            Example: window.location.href = 'https://go.hotmart.com/I102950821J?ap=366b';
            // alert('Obrigado! Você será redirecionado para o checkout do Plano Completo (substitua o redirect no código).');
        }

        function acceptSimpleOffer() {
            // console.log('User accepted simple offer: ', answers);
            // Example redirect:
            window.location.href = 'https://go.hotmart.com/I102950821J?ap=fbab';
            // alert('Obrigado! Você será redirecionado para o checkout do Plano Essencial (substitua o redirect no código).');
        }

        function finishQuiz() {
            // End/close
            console.log('User declined both offers', answers);
            alert('Tudo bem — você pode voltar quando quiser. Obrigado por testar o quiz!');
        }

        // Optional: allow keyboard navigation (Enter to select first visible option)
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const stepEl = document.querySelector('.step.active');
                if (!stepEl) return;
                // try to click first .btn.primary inside
                const first = stepEl.querySelector('.btn.primary');
                if (first) first.click();
            }
        });

        // If user reaches step 9 directly (edge), ensure processing
        // But our flow goes to step 9 only after step 8 selection.

        // Integration placeholder:
        // You can call sendAnswersToServer(answers) inside acceptMainOffer / acceptSimpleOffer
        function sendAnswersToServer(payload) {
            // Example POST (uncomment and set URL)
            /*
            fetch('https://sua-api.com/quiz', {
              method: 'POST',
              headers: {'Content-Type':'application/json'},
              body: JSON.stringify(payload)
            }).then(r => r.json()).then(res => console.log(res)).catch(err => console.error(err));
            */
        }