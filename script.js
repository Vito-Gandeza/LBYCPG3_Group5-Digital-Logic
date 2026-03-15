document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar scroll effect
    const navbar = document.querySelector('.glass-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Single Page Application (SPA) Navigation Logic
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.page-section');
    const navbarCollapse = document.getElementById('navbarNav');

    function navigateTo(targetId) {
        // Hide all sections
        sections.forEach(section => {
            section.classList.remove('active-section');
        });

        // Show target section
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.add('active-section');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Update active state in main navbar links
        document.querySelectorAll('.navbar-nav > .nav-item > .nav-link').forEach(link => {
            link.classList.remove('active');
        });

        // Try to find the clicked link in top level nav and set active
        const clickedNavLink = document.querySelector(`.navbar-nav > .nav-item > .nav-link[data-target="${targetId}"]`);
        if (clickedNavLink) {
            clickedNavLink.classList.add('active');
        } else {
            // If it was a dropdown item, set the parent dropdown toggle to active
            const clickedDropdownItem = document.querySelector(`.dropdown-item[data-target="${targetId}"]`);
            if (clickedDropdownItem) {
                const parentToggle = clickedDropdownItem.closest('.dropdown').querySelector('.dropdown-toggle');
                if (parentToggle) parentToggle.classList.add('active');
            }
        }

        // Close mobile menu if open
        if (navbarCollapse.classList.contains('show')) {
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
            if (bsCollapse) bsCollapse.hide();
        }
    }

    // Attach click events to all navigation buttons
    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = btn.getAttribute('data-target');
            if (targetId) {
                navigateTo(targetId);
            }
        });
    });

    // Handle browser back/forward buttons (basic implementation)
    // Note: For a fully robust SPA, consider using the History API (pushState/popState)
    // Currently, this just prevents default anchor behavior and handles views internally.

    // --- Native Interactive Tools Logic ---

    // 1. Logic Gates Toggle
    const toggleGateState = (btn) => {
        const currentState = btn.innerText;
        const newState = currentState === '0' ? '1' : '0';
        btn.innerText = newState;
        
        // Update styling
        if (newState === '1') {
            btn.classList.remove('btn-outline-secondary');
            btn.classList.add('btn-primary');
        } else {
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-outline-secondary');
        }
    };

    const updateGateOutput = (gateType) => {
        const outElem = document.getElementById(`${gateType}-out`);
        let result = 0;

        if (gateType === 'and') {
            const in1 = parseInt(document.getElementById('and-in-1').innerText);
            const in2 = parseInt(document.getElementById('and-in-2').innerText);
            result = in1 & in2;
        } else if (gateType === 'or') {
            const in1 = parseInt(document.getElementById('or-in-1').innerText);
            const in2 = parseInt(document.getElementById('or-in-2').innerText);
            result = in1 | in2;
        } else if (gateType === 'not') {
            const in1 = parseInt(document.getElementById('not-in').innerText);
            result = in1 === 1 ? 0 : 1;
        }

        outElem.innerText = result;
        
        // Style output
        if (result === 1) {
            outElem.classList.remove('text-secondary');
            outElem.classList.add('text-success');
        } else {
            outElem.classList.remove('text-success');
            outElem.classList.add('text-secondary');
        }
    };

    // Attach listeners for Logic Gates
    document.querySelectorAll('.gate-input').forEach(btn => {
        btn.addEventListener('click', (e) => {
            toggleGateState(e.target);
            const gateId = e.target.id;
            const gateType = gateId.split('-')[0]; // 'and', 'or', 'not'
            updateGateOutput(gateType);
        });
    });

    // 2. Number System Converter
    const decInput = document.getElementById('dec-input');
    const binInput = document.getElementById('bin-input');
    const hexInput = document.getElementById('hex-input');
    const octInput = document.getElementById('oct-input');

    const updateConversions = (value, base) => {
        if (!value) {
            decInput.value = ''; binInput.value = ''; hexInput.value = ''; octInput.value = '';
            return;
        }
        
        let decimalValue = parseInt(value, base);
        if (isNaN(decimalValue)) return; // Don't crash on invalid input, just stop converting

        if (base !== 10) decInput.value = decimalValue.toString(10);
        if (base !== 2) binInput.value = decimalValue.toString(2);
        if (base !== 16) hexInput.value = decimalValue.toString(16).toUpperCase();
        if (base !== 8) octInput.value = decimalValue.toString(8);
    };

    if (decInput) { // Ensure elements exist before adding listeners
        decInput.addEventListener('input', (e) => updateConversions(e.target.value, 10));
        binInput.addEventListener('input', (e) => updateConversions(e.target.value, 2));
        hexInput.addEventListener('input', (e) => updateConversions(e.target.value, 16));
        octInput.addEventListener('input', (e) => updateConversions(e.target.value, 8));
    }

    // 3. Binary Calculator
    const calcBtn = document.getElementById('calc-btn');
    if (calcBtn) {
        calcBtn.addEventListener('click', () => {
            const inputA = document.getElementById('calc-input-a').value.trim();
            const inputB = document.getElementById('calc-input-b').value.trim();
            const operation = document.getElementById('calc-operation').value;
            const resultElem = document.getElementById('calc-result');
            const expElem = document.getElementById('calc-explanation');

            if (!inputA || !inputB) {
                resultElem.innerText = "Error: Please enter both values";
                resultElem.classList.replace('text-success', 'text-danger');
                if(!resultElem.classList.contains('text-danger')) resultElem.classList.add('text-danger');
                expElem.innerText = "";
                return;
            }

            const binaryRegex = /^[01]+$/;
            if (!binaryRegex.test(inputA) || !binaryRegex.test(inputB)) {
                resultElem.innerText = "Error: Invalid binary (only 0 and 1)";
                resultElem.classList.replace('text-success', 'text-danger');
                if(!resultElem.classList.contains('text-danger')) resultElem.classList.add('text-danger');
                expElem.innerText = "";
                return;
            }

            const decimalA = parseInt(inputA, 2);
            const decimalB = parseInt(inputB, 2);
            let decimalResult = 0;
            let operationText = "";

            switch (operation) {
                case "ADD":
                    decimalResult = decimalA + decimalB;
                    operationText = "Addition";
                    break;
                case "SUBTRACT":
                    decimalResult = decimalA - decimalB;
                    operationText = "Subtraction";
                    break;
                case "MULTIPLY":
                    decimalResult = decimalA * decimalB;
                    operationText = "Multiplication";
                    break;
                case "AND":
                    decimalResult = decimalA & decimalB;
                    operationText = "AND (Bitwise)";
                    break;
                case "OR":
                    decimalResult = decimalA | decimalB;
                    operationText = "OR (Bitwise)";
                    break;
                case "XOR":
                    decimalResult = decimalA ^ decimalB;
                    operationText = "XOR (Bitwise)";
                    break;
            }

            let binaryResult = "";
            if (decimalResult >= 0) {
                binaryResult = decimalResult.toString(2);
                resultElem.innerText = binaryResult;
                resultElem.classList.replace('text-danger', 'text-success');
                if(!resultElem.classList.contains('text-success')) resultElem.classList.add('text-success');
            } else {
                binaryResult = "Negative (" + decimalResult + ")";
                resultElem.innerText = binaryResult;
                resultElem.classList.replace('text-success', 'text-danger');
                if(!resultElem.classList.contains('text-danger')) resultElem.classList.add('text-danger');
            }

            expElem.innerText = `${operationText}:\n` +
                `Input A (binary): ${inputA} = ${decimalA} (decimal)\n` +
                `Input B (binary): ${inputB} = ${decimalB} (decimal)\n` +
                `Result (decimal): ${decimalResult}\n` +
                `Result (binary): ${decimalResult >= 0 ? binaryResult : 'N/A'}`;
        });
    }

});