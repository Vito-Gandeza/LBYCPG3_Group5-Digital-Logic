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

    // 1. Interactive Logic Gate Playground
    const playgroundGateType = document.getElementById('playground-gate-type');
    const playgroundInputA = document.getElementById('playground-input-a');
    const playgroundInputB = document.getElementById('playground-input-b');
    const playgroundInputBContainer = document.getElementById('playground-input-b-container');
    const playgroundOutputY = document.getElementById('playground-output-y');

    const updatePlaygroundOutput = () => {
        if (!playgroundGateType || !playgroundInputA || !playgroundInputB || !playgroundOutputY) return;

        const gateType = playgroundGateType.value;
        const a = parseInt(playgroundInputA.innerText);
        const b = parseInt(playgroundInputB.innerText);
        let y = 0;

        switch (gateType) {
            case 'AND': y = a & b; break;
            case 'OR': y = a | b; break;
            case 'NOT': y = a === 0 ? 1 : 0; break;
            case 'NAND': y = !(a & b) ? 1 : 0; break;
            case 'NOR': y = !(a | b) ? 1 : 0; break;
            case 'XOR': y = a ^ b; break;
            case 'XNOR': y = !(a ^ b) ? 1 : 0; break;
        }

        playgroundOutputY.innerText = y;
        
        if (y === 1) {
            playgroundOutputY.classList.remove('text-secondary', 'border-secondary');
            playgroundOutputY.classList.add('text-success', 'border-success', 'shadow', 'shadow-success');
        } else {
            playgroundOutputY.classList.remove('text-success', 'border-success', 'shadow', 'shadow-success');
            playgroundOutputY.classList.add('text-secondary', 'border-secondary');
        }
    };

    const togglePlaygroundInput = (btn) => {
        const current = btn.innerText;
        const next = current === '0' ? '1' : '0';
        btn.innerText = next;
        
        if (next === '1') {
            btn.classList.remove('btn-outline-secondary');
            btn.classList.add('btn-primary');
        } else {
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-outline-secondary');
        }
        updatePlaygroundOutput();
    };

    if (playgroundInputA) {
        playgroundInputA.addEventListener('click', () => togglePlaygroundInput(playgroundInputA));
    }
    if (playgroundInputB) {
        playgroundInputB.addEventListener('click', () => togglePlaygroundInput(playgroundInputB));
    }
    if (playgroundGateType) {
        playgroundGateType.addEventListener('change', () => {
            if (playgroundGateType.value === 'NOT') {
                playgroundInputBContainer.style.display = 'none';
            } else {
                playgroundInputBContainer.style.display = 'flex';
            }
            updatePlaygroundOutput();
        });
    }

    // Initialize state
    updatePlaygroundOutput();

    // 1b. Interactive Truth Table Explorer
    const ttInputA = document.getElementById('tt-input-a');
    const ttInputB = document.getElementById('tt-input-b');
    const ttResAnd = document.getElementById('tt-res-and');
    const ttResOr = document.getElementById('tt-res-or');
    const ttResNot = document.getElementById('tt-res-not');
    const ttResNand = document.getElementById('tt-res-nand');
    const ttResXor = document.getElementById('tt-res-xor');

    const updateTruthTableExplorer = () => {
        if (!ttInputA || !ttInputB) return;
        
        const a = parseInt(ttInputA.innerText);
        const b = parseInt(ttInputB.innerText);
        
        const andRes = a & b;
        const orRes = a | b;
        const notRes = a === 0 ? 1 : 0;
        const nandRes = !(a & b) ? 1 : 0;
        const xorRes = a ^ b;

        const updateCell = (elem, val) => {
            if (!elem) return;
            elem.innerText = val;
            if (val === 1) {
                elem.classList.remove('text-secondary');
                elem.classList.add('text-success', 'fw-bold');
            } else {
                elem.classList.remove('text-success', 'fw-bold');
                elem.classList.add('text-secondary');
            }
        };

        updateCell(ttResAnd, andRes);
        updateCell(ttResOr, orRes);
        updateCell(ttResNot, notRes);
        updateCell(ttResNand, nandRes);
        updateCell(ttResXor, xorRes);
    };

    const toggleTtInput = (btn) => {
        const next = btn.innerText === '0' ? '1' : '0';
        btn.innerText = next;
        if (next === '1') {
            btn.classList.remove('btn-outline-secondary');
            btn.classList.add('btn-primary');
        } else {
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-outline-secondary');
        }
        updateTruthTableExplorer();
    };

    if (ttInputA) {
        ttInputA.addEventListener('click', () => toggleTtInput(ttInputA));
    }
    if (ttInputB) {
        ttInputB.addEventListener('click', () => toggleTtInput(ttInputB));
    }

    updateTruthTableExplorer();

    // 1c. Interactive 2-Variable K-Map
    const kmapCells = document.querySelectorAll('.kmap-cell');
    const kmap2vExpr = document.getElementById('kmap-2v-expr');

    const updateKmap2v = () => {
        if (!kmap2vExpr) return;
        
        let state = 0;
        kmapCells.forEach((cell, i) => {
            if (cell.innerText === '1') {
                state |= (1 << (3 - i));
            }
        });
        
        let expr = "0";
        switch (state) {
            case 0: expr = "0"; break;
            case 1: expr = "A · B"; break;
            case 2: expr = "A · B'"; break;
            case 3: expr = "A"; break;
            case 4: expr = "A' · B"; break;
            case 5: expr = "B"; break;
            case 6: expr = "A ⊕ B"; break;
            case 7: expr = "A + B"; break;
            case 8: expr = "A' · B'"; break;
            case 9: expr = "(A ⊕ B)'"; break;
            case 10: expr = "B'"; break;
            case 11: expr = "A + B'"; break;
            case 12: expr = "A'"; break;
            case 13: expr = "A' + B"; break;
            case 14: expr = "A' + B'"; break;
            case 15: expr = "1"; break;
        }

        kmap2vExpr.innerText = expr;
    };

    kmapCells.forEach(cell => {
        cell.addEventListener('click', (e) => {
            const btn = e.target;
            const next = btn.innerText === '0' ? '1' : '0';
            btn.innerText = next;
            
            if (next === '1') {
                btn.classList.remove('btn-outline-secondary', 'text-secondary');
                btn.classList.add('bg-primary', 'text-light', 'fw-bold');
            } else {
                btn.classList.remove('bg-primary', 'text-light', 'fw-bold');
                btn.classList.add('btn-outline-secondary');
            }
            updateKmap2v();
        });
    });

    if (kmapCells.length > 0) {
        updateKmap2v();
    }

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

        // Validate based on base
        let isValid = false;
        switch(base) {
            case 10: isValid = /^[0-9]+$/.test(value); break;
            case 2: isValid = /^[01]+$/.test(value); break;
            case 16: isValid = /^[0-9a-fA-F]+$/.test(value); break;
            case 8: isValid = /^[0-7]+$/.test(value); break;
        }

        if (!isValid) {
            return; // Ignore invalid keystrokes
        }
        
        let decimalValue = parseInt(value, base);
        if (isNaN(decimalValue)) return;

        if (base !== 10 && decInput) decInput.value = decimalValue.toString(10);
        if (base !== 2 && binInput) binInput.value = decimalValue.toString(2);
        if (base !== 16 && hexInput) hexInput.value = decimalValue.toString(16).toUpperCase();
        if (base !== 8 && octInput) octInput.value = decimalValue.toString(8);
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