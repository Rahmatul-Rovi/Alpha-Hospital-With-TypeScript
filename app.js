// app.ts
var HospitalManager = /** @class */ (function () {
    function HospitalManager() {
        this.patients = [];
        this.totalRevenue = 0;
    }
    // Admission Logic
    HospitalManager.prototype.admit = function () {
        var nameEl = document.getElementById('pName');
        var diseaseEl = document.getElementById('pDisease');
        var statusEl = document.getElementById('pStatus');
        var feeEl = document.getElementById('pFee');
        if (!nameEl.value || !feeEl.value) {
            alert("Please fill name and fee!");
            return;
        }
        var newPatient = {
            id: Math.floor(Math.random() * 9000) + 1000,
            name: nameEl.value,
            disease: diseaseEl.value,
            status: statusEl.value,
            fee: Number(feeEl.value)
        };
        this.patients.push(newPatient);
        this.totalRevenue += newPatient.fee;
        // Clear Inputs
        nameEl.value = "";
        diseaseEl.value = "";
        feeEl.value = "";
        this.render();
    };
    // Discharge Logic
    HospitalManager.prototype.release = function (id) {
        var patient = this.patients.find(function (p) { return p.id === id; });
        if (patient) {
            alert("Discharging ".concat(patient.name, "\nFinal Bill: ").concat(patient.fee, " BDT paid."));
            this.patients = this.patients.filter(function (p) { return p.id !== id; });
            this.render();
        }
    };
    // Render View
    HospitalManager.prototype.render = function () {
        var tableBody = document.getElementById('patient-table-body');
        var searchInput = document.getElementById('search').value.toLowerCase();
        tableBody.innerHTML = "";
        var criticalCount = 0;
        var filtered = this.patients.filter(function (p) { return p.name.toLowerCase().includes(searchInput); });
        filtered.forEach(function (p) {
            if (p.status === 'Critical')
                criticalCount++;
            var row = "\n                <tr>\n                    <td>#".concat(p.id, "</td>\n                    <td>").concat(p.name, "<br><small>").concat(p.disease, "</small></td>\n                    <td class=\"").concat(p.status === 'Critical' ? 'status-critical' : 'status-stable', "\">").concat(p.status, "</td>\n                    <td>").concat(p.fee, " \u09F3</td>\n                    <td class=\"action-btns\">\n                        <button class=\"del-btn\" onclick=\"hospital.release(").concat(p.id, ")\">Discharge</button>\n                    </td>\n                </tr>\n            ");
            tableBody.innerHTML += row;
        });
        // Update Stats
        document.getElementById('count-total').innerText = this.patients.length.toString();
        document.getElementById('count-critical').innerText = criticalCount.toString();
        document.getElementById('count-revenue').innerText = this.totalRevenue + " ৳";
    };
    return HospitalManager;
}());
// Initialize Globally for HTML access
var hospital = new HospitalManager();
