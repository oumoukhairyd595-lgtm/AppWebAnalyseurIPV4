/**
 * Analyseur IPv4 et Calculateur de Sous-Réseaux
 * Version améliorée avec mode interactif, animations pédagogiques et dark mode
 * 
 * Auteur: [Votre nom]
 * Date: 2024
 */

// ==================== GESTION DU THEME SOMBRE/CLAIR ====================

class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.body = document.body;
        this.themeIcon = document.querySelector('.theme-icon');
        this.themeText = document.querySelector('.theme-text');
        
        this.init();
    }
    
    init() {
        if (!this.themeToggle) return;
        
        // Vérifier le thème sauvegardé
        const savedTheme = localStorage.getItem('theme') || 'light';
        this.setTheme(savedTheme);
        
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
    }
    
    setTheme(theme) {
        this.body.className = theme + '-mode';
        if (this.themeIcon) this.themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
        if (this.themeText) this.themeText.textContent = theme === 'dark' ? 'Mode clair' : 'Mode sombre';
        localStorage.setItem('theme', theme);
    }
    
    toggleTheme() {
        const currentTheme = this.body.classList.contains('dark-mode') ? 'dark' : 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
    }
}

// ==================== UTILITAIRES RÉSEAU ====================

class NetworkUtils {
    /**
     * Convertit une adresse IP en tableau d'octets
     * @param {string} ip - Adresse IP au format décimal pointé
     * @returns {number[]|null} Tableau d'octets ou null si invalide
     */
    static ipToOctets(ip) {
        if (!ip || typeof ip !== 'string') return null;
        
        const octets = ip.split('.');
        if (octets.length !== 4) return null;
        
        const numbers = octets.map(octet => {
            const num = parseInt(octet, 10);
            if (isNaN(num) || num < 0 || num > 255 || octet !== num.toString()) return null;
            return num;
        });
        
        return numbers.every(num => num !== null) ? numbers : null;
    }
    
    /**
     * Valide une adresse IPv4
     * @param {string} ip - Adresse IP à valider
     * @returns {boolean} True si l'adresse est valide
     */
    static isValidIPv4(ip) {
        return this.ipToOctets(ip) !== null;
    }
    
    /**
     * Valide un masque de sous-réseau
     * @param {string} mask - Masque au format décimal pointé
     * @returns {boolean} True si le masque est valide
     */
    static isValidMask(mask) {
        const octets = this.ipToOctets(mask);
        if (!octets) return false;
        
        // Vérifier que le masque est valide (bits 1 suivis de bits 0)
        const binary = this.octetsToBinaryString(octets);
        const firstZero = binary.indexOf('0');
        const lastOne = binary.lastIndexOf('1');
        
        return firstZero === -1 || lastOne < firstZero;
    }
    
    /**
     * Convertit un masque CIDR en masque décimal
     * @param {number|string} cidr - Masque CIDR (0-32)
     * @returns {string|null} Masque en format décimal pointé
     */
    static cidrToMask(cidr) {
        cidr = parseInt(cidr, 10);
        if (isNaN(cidr) || cidr < 0 || cidr > 32) return null;
        
        const mask = [];
        for (let i = 0; i < 4; i++) {
            const bits = Math.min(8, Math.max(0, cidr - i * 8));
            mask.push(bits === 0 ? 0 : 256 - Math.pow(2, 8 - bits));
        }
        
        return mask.join('.');
    }
    
    /**
     * Convertit un masque décimal en CIDR
     * @param {string} mask - Masque en format décimal pointé
     * @returns {number|null} Valeur CIDR ou null si invalide
     */
    static maskToCIDR(mask) {
        const octets = this.ipToOctets(mask);
        if (!octets || !this.isValidMask(mask)) return null;
        
        const binary = this.octetsToBinaryString(octets);
        return binary.split('1').length - 1;
    }
    
    /**
     * Convertit des octets en chaîne binaire
     * @param {number[]} octets - Tableau d'octets
     * @returns {string} Chaîne binaire de 32 bits
     */
    static octetsToBinaryString(octets) {
        return octets.map(octet => 
            octet.toString(2).padStart(8, '0')
        ).join('');
    }
    
    /**
     * Convertit une chaîne binaire en adresse IP
     * @param {string} binary - Chaîne binaire de 32 bits
     * @returns {string} Adresse IP en format décimal pointé
     */
    static binaryStringToIP(binary) {
        const octets = [];
        for (let i = 0; i < 4; i++) {
            const start = i * 8;
            const end = start + 8;
            octets.push(parseInt(binary.substring(start, end), 2));
        }
        return octets.join('.');
    }
    
    /**
     * Détermine la classe d'une adresse IP avec explication
     * @param {number[]} octets - Tableau d'octets
     * @returns {Object} Informations sur la classe
     */
    static getIPClass(octets) {
        const firstOctet = octets[0];
        
        if (firstOctet >= 1 && firstOctet <= 126) {
            return {
                classe: 'A',
                explication: `Classe A (${firstOctet} entre 1 et 126) - Réseaux de grande taille (16 millions d'hôtes)`
            };
        }
        if (firstOctet >= 128 && firstOctet <= 191) {
            return {
                classe: 'B',
                explication: `Classe B (${firstOctet} entre 128 et 191) - Réseaux de taille moyenne (65 534 hôtes)`
            };
        }
        if (firstOctet >= 192 && firstOctet <= 223) {
            return {
                classe: 'C',
                explication: `Classe C (${firstOctet} entre 192 et 223) - Petits réseaux (254 hôtes)`
            };
        }
        if (firstOctet >= 224 && firstOctet <= 239) {
            return {
                classe: 'D (Multicast)',
                explication: `Classe D (${firstOctet} entre 224 et 239) - Utilisé pour le multicast`
            };
        }
        if (firstOctet >= 240 && firstOctet <= 255) {
            return {
                classe: 'E (Réservée)',
                explication: `Classe E (${firstOctet} entre 240 et 255) - Réservé pour usage futur`
            };
        }
        return {
            classe: 'Spéciale',
            explication: `${firstOctet} - Adresse spéciale (0 ou 255 non standard)`
        };
    }
    
    /**
     * Obtient le masque par défaut pour une classe d'adresse
     * @param {string} ipClass - Classe de l'adresse
     * @returns {string} Masque par défaut
     */
    static getDefaultMask(ipClass) {
        const masks = {
            'A': '255.0.0.0',
            'B': '255.255.0.0',
            'C': '255.255.255.0'
        };
        
        return masks[ipClass.charAt(0)] || '255.255.255.0';
    }
    
    /**
     * Calcule l'adresse réseau
     * @param {number[]} ipOctets - Octets de l'IP
     * @param {number[]} maskOctets - Octets du masque
     * @returns {string} Adresse réseau
     */
    static calculateNetworkAddress(ipOctets, maskOctets) {
        return ipOctets.map((octet, i) => octet & maskOctets[i]).join('.');
    }
    
    /**
     * Calcule l'adresse de broadcast
     * @param {number[]} ipOctets - Octets de l'IP
     * @param {number[]} maskOctets - Octets du masque
     * @returns {string} Adresse de broadcast
     */
    static calculateBroadcastAddress(ipOctets, maskOctets) {
        return ipOctets.map((octet, i) => octet | (~maskOctets[i] & 255)).join('.');
    }
    
    /**
     * Calcule le nombre d'hôtes par réseau
     * @param {number} cidr - Masque CIDR
     * @returns {number} Nombre d'hôtes utilisables
     */
    static getHostsCount(cidr) {
        if (cidr >= 31) return cidr === 31 ? 2 : 1; // /31 et /32 sont spéciaux
        return Math.pow(2, 32 - cidr) - 2;
    }
}

// ==================== ANALYSEUR INTERACTIF ====================

class InteractiveAnalyzer {
    constructor() {
        this.input = document.getElementById('ipAddress');
        this.errorDiv = document.getElementById('ipError');
        this.resultsDiv = document.getElementById('ipResults');
        this.explanationDiv = document.getElementById('ipExplanation');
        
        this.init();
    }
    
    init() {
        if (!this.input) return;
        
        this.input.addEventListener('input', () => this.analyze());
        // Analyse initiale si valeur par défaut
        if (this.input.value) {
            this.analyze();
        }
    }
    
    analyze() {
        const ip = this.input.value.trim();
        
        // Effacer les résultats précédents
        if (this.resultsDiv) this.resultsDiv.innerHTML = '';
        if (this.explanationDiv) this.explanationDiv.innerHTML = '';
        
        if (!ip) {
            if (this.errorDiv) this.errorDiv.textContent = '';
            return;
        }
        
        const octets = NetworkUtils.ipToOctets(ip);
        
        if (!octets) {
            if (this.errorDiv) {
                this.errorDiv.textContent = '❌ Format IPv4 invalide. Utilisez le format: xxx.xxx.xxx.xxx avec chaque octet entre 0 et 255';
            }
            return;
        }
        
        if (this.errorDiv) this.errorDiv.textContent = '';
        
        // Obtenir la classe et l'explication
        const classInfo = NetworkUtils.getIPClass(octets);
        const defaultMask = NetworkUtils.getDefaultMask(classInfo.classe);
        const maskOctets = NetworkUtils.ipToOctets(defaultMask);
        const cidr = NetworkUtils.maskToCIDR(defaultMask) || 24;
        
        // Calculer réseau et broadcast
        const networkAddress = NetworkUtils.calculateNetworkAddress(octets, maskOctets);
        const broadcastAddress = NetworkUtils.calculateBroadcastAddress(octets, maskOctets);
        
        // Vérifications avancées
        const isNetworkAddress = ip === networkAddress;
        const isBroadcastAddress = ip === broadcastAddress;
        
        // Afficher les résultats
        if (this.resultsDiv) {
            this.resultsDiv.innerHTML = `
                <div class="result-item">
                    <h3>Classe d'adresse</h3>
                    <p>${classInfo.classe}</p>
                </div>
                <div class="result-item">
                    <h3>Masque par défaut</h3>
                    <p>${defaultMask}</p>
                </div>
                <div class="result-item">
                    <h3>CIDR</h3>
                    <p>/${cidr}</p>
                </div>
                <div class="result-item">
                    <h3>Adresse réseau</h3>
                    <p>${networkAddress} ${isNetworkAddress ? '⚠️ (C\'est l\'adresse réseau)' : ''}</p>
                </div>
                <div class="result-item">
                    <h3>Adresse de broadcast</h3>
                    <p>${broadcastAddress} ${isBroadcastAddress ? '⚠️ (C\'est l\'adresse de broadcast)' : ''}</p>
                </div>
            `;
        }
        
        // Afficher l'explication pédagogique
        if (this.explanationDiv) {
            let warningMessage = '';
            if (isNetworkAddress) {
                warningMessage += '<p class="config-warning" style="padding: 5px; margin-top: 5px;">⚠️ Cette adresse est l\'adresse réseau elle-même, elle ne peut pas être attribuée à un hôte.</p>';
            }
            if (isBroadcastAddress) {
                warningMessage += '<p class="config-warning" style="padding: 5px; margin-top: 5px;">⚠️ Cette adresse est l\'adresse de broadcast, elle ne peut pas être attribuée à un hôte.</p>';
            }
            
            this.explanationDiv.innerHTML = `
                <strong>📝 Explication :</strong> ${classInfo.explication}<br>
                <strong>🔢 Analyse binaire :</strong> ${octets[0]}.${octets[1]}.${octets[2]}.${octets[3]}<br>
                <strong>🧮 Calcul du réseau :</strong> IP & Masque = ${networkAddress}<br>
                <strong>📊 Nombre d'hôtes possibles :</strong> ${NetworkUtils.getHostsCount(cidr)} adresses utilisables
                ${warningMessage}
            `;
        }
    }
}

// ==================== CALCULATEUR PÉDAGOGIQUE ====================

class PedagogicalSubnetCalculator {
    constructor() {
        this.networkInput = document.getElementById('networkAddress');
        this.maskCIDR = document.getElementById('maskCIDR');
        this.maskDecimal = document.getElementById('maskDecimal');
        this.calculationType = document.getElementById('calculationType');
        this.subnetValue = document.getElementById('subnetValue');
        this.calculateBtn = document.getElementById('calculateSubnets');
        this.errorDiv = document.getElementById('subnetError');
        this.resultsDiv = document.getElementById('subnetResults');
        this.animationDiv = document.getElementById('pedagogicalAnimation');
        this.stepsDiv = document.getElementById('animationSteps');
        
        this.init();
    }
    
    init() {
        if (!this.calculateBtn) return;
        
        // Synchroniser les entrées de masque
        if (this.maskCIDR) {
            this.maskCIDR.addEventListener('input', () => this.syncMasks('cidr'));
        }
        if (this.maskDecimal) {
            this.maskDecimal.addEventListener('input', () => this.syncMasks('decimal'));
        }
        
        this.calculateBtn.addEventListener('click', () => this.calculate());
    }
    
    syncMasks(source) {
        if (source === 'cidr' && this.maskCIDR && this.maskDecimal) {
            const cidr = this.maskCIDR.value.replace('/', '');
            const mask = NetworkUtils.cidrToMask(cidr);
            if (mask) {
                this.maskDecimal.value = mask;
            }
        } else if (source === 'decimal' && this.maskCIDR && this.maskDecimal) {
            const cidr = NetworkUtils.maskToCIDR(this.maskDecimal.value);
            if (cidr !== null) {
                this.maskCIDR.value = '/' + cidr;
            }
        }
    }
    
    calculate() {
        const network = this.networkInput ? this.networkInput.value.trim() : '';
        const cidrStr = this.maskCIDR ? this.maskCIDR.value.replace('/', '') : '';
        const decimalMask = this.maskDecimal ? this.maskDecimal.value.trim() : '';
        const type = this.calculationType ? this.calculationType.value : 'subnets';
        const value = this.subnetValue ? parseInt(this.subnetValue.value, 10) : 4;
        
        if (this.resultsDiv) this.resultsDiv.innerHTML = '';
        if (this.animationDiv) this.animationDiv.classList.add('hidden');
        if (this.errorDiv) this.errorDiv.textContent = '';
        
        // Validation
        const networkOctets = NetworkUtils.ipToOctets(network);
        if (!networkOctets) {
            if (this.errorDiv) this.errorDiv.textContent = '❌ Adresse réseau invalide';
            return;
        }
        
        let cidr = null;
        if (cidrStr) {
            cidr = parseInt(cidrStr, 10);
            if (isNaN(cidr) || cidr < 0 || cidr > 32) {
                if (this.errorDiv) this.errorDiv.textContent = '❌ Masque CIDR invalide (doit être entre 0 et 32)';
                return;
            }
        } else if (decimalMask) {
            cidr = NetworkUtils.maskToCIDR(decimalMask);
            if (cidr === null) {
                if (this.errorDiv) this.errorDiv.textContent = '❌ Masque décimal invalide';
                return;
            }
        } else {
            if (this.errorDiv) this.errorDiv.textContent = '❌ Veuillez entrer un masque valide';
            return;
        }
        
        if (isNaN(value) || value < 1) {
            if (this.errorDiv) this.errorDiv.textContent = '❌ Valeur invalide';
            return;
        }
        
        // Vérifier que le nombre de sous-réseaux est possible
        const maxPossibleBits = 32 - cidr;
        if (type === 'subnets') {
            const bitsNeeded = Math.ceil(Math.log2(value));
            if (bitsNeeded > maxPossibleBits) {
                if (this.errorDiv) {
                    this.errorDiv.textContent = `❌ Impossible de créer ${value} sous-réseaux avec ce masque. Maximum possible: ${Math.pow(2, maxPossibleBits)}`;
                }
                return;
            }
        } else {
            const bitsNeeded = Math.ceil(Math.log2(value + 2));
            if (bitsNeeded > maxPossibleBits) {
                if (this.errorDiv) {
                    this.errorDiv.textContent = `❌ Impossible d'avoir ${value} hôtes avec ce masque. Maximum possible: ${Math.pow(2, maxPossibleBits) - 2}`;
                }
                return;
            }
        }
        
        if (this.errorDiv) this.errorDiv.textContent = '';
        
        // Calculer le nouveau masque
        let newCIDR;
        let explanation = [];
        
        if (type === 'subnets') {
            const bitsNeeded = Math.ceil(Math.log2(value));
            newCIDR = cidr + bitsNeeded;
            
            // Générer les étapes pédagogiques
            explanation = [
                `Étape 1: Pour créer ${value} sous-réseaux, il faut ${bitsNeeded} bits supplémentaires (2^${bitsNeeded} = ${Math.pow(2, bitsNeeded)})`,
                `Étape 2: Masque original: /${cidr} (${NetworkUtils.cidrToMask(cidr)})`,
                `Étape 3: On emprunte ${bitsNeeded} bits à la partie hôte`,
                `Étape 4: Nouveau masque: /${newCIDR} (${NetworkUtils.cidrToMask(newCIDR)})`,
                `Étape 5: Nombre de sous-réseaux possibles: 2^${bitsNeeded} = ${Math.pow(2, bitsNeeded)}`,
                `Étape 6: Hôtes par sous-réseau: 2^${32 - newCIDR} - 2 = ${Math.pow(2, 32 - newCIDR) - 2}`
            ];
        } else {
            const bitsForHosts = Math.ceil(Math.log2(value + 2));
            newCIDR = 32 - bitsForHosts;
            
            explanation = [
                `Étape 1: Pour ${value} hôtes, il faut ${value + 2} adresses (réseau + broadcast inclus)`,
                `Étape 2: Nombre de bits hôte nécessaires: ${bitsForHosts} bits (2^${bitsForHosts} = ${Math.pow(2, bitsForHosts)})`,
                `Étape 3: Masque original: /${cidr}`,
                `Étape 4: Nouveau masque: /${newCIDR} (${NetworkUtils.cidrToMask(newCIDR)})`,
                `Étape 5: Hôtes disponibles: ${Math.pow(2, 32 - newCIDR) - 2}`
            ];
        }
        
        // Afficher l'animation pédagogique
        if (this.stepsDiv) {
            this.stepsDiv.innerHTML = explanation.map((step, index) => `
                <div class="step">
                    <span class="step-number">${index + 1}</span>
                    ${step}
                </div>
            `).join('');
        }
        
        if (this.animationDiv) {
            this.animationDiv.classList.remove('hidden');
        }
        
        // Générer les sous-réseaux
        const subnets = this.generateSubnets(network, cidr, newCIDR);
        
        // Afficher le tableau
        this.displaySubnetTable(subnets, newCIDR);
    }
    
    generateSubnets(networkAddress, originalCIDR, newCIDR) {
        const networkOctets = NetworkUtils.ipToOctets(networkAddress);
        if (!networkOctets) return [];
        
        const numSubnets = Math.pow(2, newCIDR - originalCIDR);
        const step = Math.pow(2, 32 - newCIDR);
        const networkBinary = NetworkUtils.octetsToBinaryString(networkOctets);
        const networkDecimal = parseInt(networkBinary, 2);
        
        const subnets = [];
        
        for (let i = 0; i < numSubnets; i++) {
            const subnetDecimal = networkDecimal + (i * step);
            const subnetBinary = subnetDecimal.toString(2).padStart(32, '0');
            const subnetIP = NetworkUtils.binaryStringToIP(subnetBinary);
            
            // Calculer broadcast
            const broadcastDecimal = subnetDecimal + step - 1;
            const broadcastBinary = broadcastDecimal.toString(2).padStart(32, '0');
            const broadcastIP = NetworkUtils.binaryStringToIP(broadcastBinary);
            
            // Calculer première et dernière adresse utilisable
            const firstUsableDecimal = subnetDecimal + 1;
            const lastUsableDecimal = broadcastDecimal - 1;
            const firstUsableBinary = firstUsableDecimal.toString(2).padStart(32, '0');
            const lastUsableBinary = lastUsableDecimal.toString(2).padStart(32, '0');
            
            subnets.push({
                index: i + 1,
                network: subnetIP,
                broadcast: broadcastIP,
                firstUsable: NetworkUtils.binaryStringToIP(firstUsableBinary),
                lastUsable: NetworkUtils.binaryStringToIP(lastUsableBinary),
                hostCount: step - 2,
                cidr: newCIDR,
                mask: NetworkUtils.cidrToMask(newCIDR)
            });
        }
        
        return subnets;
    }
    
    displaySubnetTable(subnets, newCIDR) {
        if (!this.resultsDiv) return;
        
        if (!subnets || subnets.length === 0) {
            this.resultsDiv.innerHTML = '<p class="error-message">Aucun sous-réseau généré</p>';
            return;
        }
        
        let tableHTML = `
            <h3>📋 Tableau des sous-réseaux (/${newCIDR})</h3>
            <div class="table-container">
                <table class="subnet-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Adresse réseau</th>
                            <th>Premier hôte</th>
                            <th>Dernier hôte</th>
                            <th>Broadcast</th>
                            <th>Masque</th>
                            <th>Hôtes</th>
                        </tr>
                    </thead>
                    <tbody>
        `;
        
        subnets.forEach(subnet => {
            tableHTML += `
                <tr>
                    <td><strong>${subnet.index}</strong></td>
                    <td><code>${subnet.network}</code></td>
                    <td><code>${subnet.firstUsable}</code></td>
                    <td><code>${subnet.lastUsable}</code></td>
                    <td><code>${subnet.broadcast}</code></td>
                    <td><code>${subnet.mask}</code></td>
                    <td>${subnet.hostCount}</td>
                </tr>
            `;
        });
        
        tableHTML += `
                    </tbody>
                </table>
            </div>
            <p class="info-message" style="margin-top: 10px;">
                <strong>Total:</strong> ${subnets.length} sous-réseaux, ${subnets[0].hostCount} hôtes utilisables par sous-réseau
            </p>
        `;
        
        this.resultsDiv.innerHTML = tableHTML;
    }
}

// ==================== VÉRIFICATEUR DE CONFIGURATION AVANCÉ ====================

class AdvancedConfigVerifier {
    constructor() {
        this.hostIp = document.getElementById('hostIp');
        this.hostMask = document.getElementById('hostMask');
        this.gateway = document.getElementById('gateway');
        this.verifyBtn = document.getElementById('verifyConfig');
        this.errorDiv = document.getElementById('configError');
        this.resultsDiv = document.getElementById('configResults');
        
        this.init();
    }
    
    init() {
        if (this.verifyBtn) {
            this.verifyBtn.addEventListener('click', () => this.verify());
        }
    }
    
    verify() {
        const host = this.hostIp ? this.hostIp.value.trim() : '';
        const mask = this.hostMask ? this.hostMask.value.trim() : '';
        const gateway = this.gateway ? this.gateway.value.trim() : '';
        
        if (this.resultsDiv) this.resultsDiv.innerHTML = '';
        if (this.errorDiv) this.errorDiv.textContent = '';
        
        // Validation des entrées
        const hostOctets = NetworkUtils.ipToOctets(host);
        const maskOctets = NetworkUtils.ipToOctets(mask);
        const gatewayOctets = NetworkUtils.ipToOctets(gateway);
        
        const issues = [];
        const suggestions = [];
        let status = 'success';
        
        // Vérification 1: IP hôte valide
        if (!hostOctets) {
            issues.push("❌ L'adresse IP de l'hôte est invalide");
            status = 'error';
        }
        
        // Vérification 2: Masque valide
        if (!maskOctets || !NetworkUtils.isValidMask(mask)) {
            issues.push("❌ Le masque de sous-réseau est invalide");
            status = 'error';
        }
        
        // Vérification 3: Passerelle valide
        if (!gatewayOctets) {
            issues.push("❌ L'adresse de la passerelle est invalide");
            status = 'error';
        }
        
        // Si les entrées sont valides, procéder aux vérifications avancées
        if (hostOctets && maskOctets && gatewayOctets && NetworkUtils.isValidMask(mask)) {
            const networkAddress = NetworkUtils.calculateNetworkAddress(hostOctets, maskOctets);
            const broadcastAddress = NetworkUtils.calculateBroadcastAddress(hostOctets, maskOctets);
            const gatewayNetwork = NetworkUtils.calculateNetworkAddress(gatewayOctets, maskOctets);
            const cidr = NetworkUtils.maskToCIDR(mask);
            
            // Vérification 4: IP hôte n'est pas l'adresse réseau
            if (host === networkAddress) {
                issues.push("⚠️ L'adresse IP de l'hôte est l'adresse réseau (non attribuable)");
                suggestions.push("Utilisez une adresse dans la plage des adresses utilisables");
                status = 'warning';
            }
            
            // Vérification 5: IP hôte n'est pas l'adresse de broadcast
            if (host === broadcastAddress) {
                issues.push("⚠️ L'adresse IP de l'hôte est l'adresse de broadcast (non attribuable)");
                suggestions.push("Utilisez une adresse dans la plage des adresses utilisables");
                status = 'warning';
            }
            
            // Vérification 6: Même réseau
            if (networkAddress !== gatewayNetwork) {
                issues.push("❌ L'hôte et la passerelle ne sont pas dans le même réseau");
                suggestions.push(`La passerelle devrait être dans le réseau ${networkAddress}`);
                status = 'error';
            }
            
            // Vérification 7: Passerelle n'est pas l'adresse réseau
            if (gateway === networkAddress) {
                issues.push("❌ La passerelle ne peut pas être l'adresse réseau");
                suggestions.push("Utilisez une adresse valide dans la plage des adresses utilisables");
                status = 'error';
            }
            
            // Vérification 8: Passerelle n'est pas l'adresse de broadcast
            if (gateway === broadcastAddress) {
                issues.push("❌ La passerelle ne peut pas être l'adresse de broadcast");
                suggestions.push("Utilisez une adresse valide dans la plage des adresses utilisables");
                status = 'error';
            }
            
            // Vérification 9: Premier et dernier octet de l'IP hôte
            if (hostOctets[0] === 0) {
                issues.push("⚠️ L'adresse commence par 0 (réseau 'this' non routable)");
                status = 'warning';
            }
            if (hostOctets[0] === 255) {
                issues.push("⚠️ L'adresse commence par 255 (broadcast limité)");
                status = 'warning';
            }
            
            // Vérification 10: Masque trop petit
            if (cidr < 8) {
                issues.push("⚠️ Masque très large, risque de broadcast excessif");
                suggestions.push("Envisagez un masque plus restrictif si possible");
                status = 'warning';
            }
            
            // Si aucune erreur, configuration valide
            if (issues.length === 0) {
                issues.push("✅ Configuration valide !");
                suggestions.push("L'hôte peut communiquer avec la passerelle");
            }
        }
        
        // Afficher les résultats
        this.displayResults(issues, suggestions, status);
    }
    
    displayResults(issues, suggestions, status) {
        if (!this.resultsDiv) return;
        
        const statusClass = status === 'success' ? 'config-success' : 
                           status === 'warning' ? 'config-warning' : 'config-error';
        
        let html = `
            <div class="config-result ${statusClass}">
                <h3>Résultats de la vérification</h3>
                <ul class="issues-list" style="list-style: none; padding-left: 0;">
        `;
        
        issues.forEach(issue => {
            html += `<li style="margin-bottom: 8px;">${issue}</li>`;
        });
        
        if (suggestions.length > 0) {
            html += `
                </ul>
                <h4 style="margin-top: 15px; margin-bottom: 10px;">💡 Suggestions :</h4>
                <ul class="suggestion-list" style="list-style: none; padding-left: 0;">
            `;
            suggestions.forEach(suggestion => {
                html += `<li style="margin-bottom: 5px;">→ ${suggestion}</li>`;
            });
        }
        
        html += `
                </ul>
            </div>
        `;
        
        this.resultsDiv.innerHTML = html;
    }
}

// ==================== VISUALISATEUR BINAIRE ====================

class BinaryVisualizer {
    constructor() {
        this.binaryIp = document.getElementById('binaryIp');
        this.binaryMask = document.getElementById('binaryMask');
        this.visualizeBtn = document.getElementById('visualizeBinary');
        this.resultsDiv = document.getElementById('binaryResults');
        
        this.init();
    }
    
    init() {
        if (this.visualizeBtn) {
            this.visualizeBtn.addEventListener('click', () => this.visualize());
        }
    }
    
    visualize() {
        const ip = this.binaryIp ? this.binaryIp.value.trim() : '';
        const mask = this.binaryMask ? this.binaryMask.value.trim() : '';
        
        if (!this.resultsDiv) return;
        
        const ipOctets = NetworkUtils.ipToOctets(ip);
        const maskOctets = NetworkUtils.ipToOctets(mask);
        
        if (!ipOctets || !maskOctets || !NetworkUtils.isValidMask(mask)) {
            this.resultsDiv.innerHTML = '<p class="error-message">Adresse IP ou masque invalide</p>';
            return;
        }
        
        const ipBinary = NetworkUtils.octetsToBinaryString(ipOctets);
        const maskBinary = NetworkUtils.octetsToBinaryString(maskOctets);
        const cidr = NetworkUtils.maskToCIDR(mask);
        
        // Calculer l'opération AND
        const andResult = [];
        for (let i = 0; i < 32; i++) {
            andResult.push(ipBinary[i] === '1' && maskBinary[i] === '1' ? '1' : '0');
        }
        
        const networkAddress = NetworkUtils.binaryStringToIP(andResult.join(''));
        
        // Préparer les données pour le tableau
        const binaryData = [];
        for (let i = 0; i < 4; i++) {
            const start = i * 8;
            const end = start + 8;
            
            binaryData.push({
                octet: i + 1,
                ipDecimal: ipOctets[i],
                ipBinary: ipBinary.substring(start, end),
                maskDecimal: maskOctets[i],
                maskBinary: maskBinary.substring(start, end),
                andBinary: andResult.join('').substring(start, end),
                andDecimal: parseInt(andResult.join('').substring(start, end), 2)
            });
        }
        
        // Créer le tableau HTML
        let tableHTML = `
            <h3>Visualisation binaire (CIDR: /${cidr})</h3>
            <table class="binary-table">
                <thead>
                    <tr>
                        <th>Octet</th>
                        <th>Décimal</th>
                        <th>Binaire</th>
                        <th>Type</th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        // Ligne IP
        binaryData.forEach((data, index) => {
            const isNetworkBit = index < Math.floor(cidr / 8) || 
                                (index === Math.floor(cidr / 8) && cidr % 8 > 0);
            
            tableHTML += `
                <tr>
                    <td><strong>Octet ${data.octet}</strong></td>
                    <td>${data.ipDecimal}</td>
                    <td class="${isNetworkBit ? 'binary-network-bit' : 'binary-host-bit'}">
                        ${data.ipBinary.match(/.{1,4}/g).join(' ')}
                    </td>
                    <td>
                        ${isNetworkBit ? 
                          '<span class="binary-highlight">Bits réseau</span>' : 
                          '<span class="binary-highlight">Bits hôte</span>'}
                    </td>
                </tr>
            `;
        });
        
        // Ligne masque
        tableHTML += `<tr><td colspan="4" style="background-color: var(--border-color); height: 2px;"></td></tr>`;
        binaryData.forEach(data => {
            tableHTML += `
                <tr>
                    <td><strong>Masque ${data.octet}</strong></td>
                    <td>${data.maskDecimal}</td>
                    <td class="binary-network-bit">
                        ${data.maskBinary.match(/.{1,4}/g).join(' ')}
                    </td>
                    <td>Masque</td>
                </tr>
            `;
        });
        
        // Ligne résultat ET
        tableHTML += `<tr><td colspan="4" style="background-color: var(--border-color); height: 2px;"></td></tr>`;
        binaryData.forEach(data => {
            tableHTML += `
                <tr>
                    <td><strong>Réseau ${data.octet}</strong></td>
                    <td>${data.andDecimal}</td>
                    <td class="binary-network-bit">
                        ${data.andBinary.match(/.{1,4}/g).join(' ')}
                    </td>
                    <td>IP & Masque</td>
                </tr>
            `;
        });
        
        tableHTML += `
                </tbody>
            </table>
            <p style="margin-top: 10px; text-align: center;">
                <strong>Adresse réseau obtenue :</strong> ${networkAddress}
            </p>
        `;
        
        this.resultsDiv.innerHTML = tableHTML;
    }
}

// ==================== INITIALISATION ====================

document.addEventListener('DOMContentLoaded', () => {
    // Initialiser le gestionnaire de thème
    new ThemeManager();
    
    // Initialiser l'analyseur d'adresses IPv4
    new InteractiveAnalyzer();
    
    // Initialiser le calculateur de sous-réseaux
    new PedagogicalSubnetCalculator();
    
    // Initialiser le vérificateur de configuration
    new AdvancedConfigVerifier();
    
    // Initialiser le visualisateur binaire
    new BinaryVisualizer();
});