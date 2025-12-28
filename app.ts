// app.ts

interface Patient {
    id: number;
    name: string;
    disease: string;
    status: 'Stable' | 'Critical';
    fee: number;
}

class HospitalManager {
    private patients: Patient[] = [];
    private totalRevenue: number = 0;

    // Admission Logic
    admit(): void {
        const nameEl = document.getElementById('pName') as HTMLInputElement;
        const diseaseEl = document.getElementById('pDisease') as HTMLInputElement;
        const statusEl = document.getElementById('pStatus') as HTMLSelectElement;
        const feeEl = document.getElementById('pFee') as HTMLInputElement;

        if (!nameEl.value || !feeEl.value) {
            alert("Please fill name and fee!");
            return;
        }

        const newPatient: Patient = {
            id: Math.floor(Math.random() * 9000) + 1000,
            name: nameEl.value,
            disease: diseaseEl.value,
            status: statusEl.value as 'Stable' | 'Critical',
            fee: Number(feeEl.value)
        };

        this.patients.push(newPatient);
        this.totalRevenue += newPatient.fee;
        
        // Clear Inputs
        nameEl.value = ""; diseaseEl.value = ""; feeEl.value = "";
        
        this.render();
    }

    // Discharge Logic
    release(id: number): void {
        const patient = this.patients.find(p => p.id === id);
        if (patient) {
            alert(`Discharging ${patient.name}\nFinal Bill: ${patient.fee} BDT paid.`);
            this.patients = this.patients.filter(p => p.id !== id);
            this.render();
        }
    }

    // Render View
    render(): void {
        const tableBody = document.getElementById('patient-table-body') as HTMLElement;
        const searchInput = (document.getElementById('search') as HTMLInputElement).value.toLowerCase();
        
        tableBody.innerHTML = "";
        let criticalCount = 0;

        const filtered = this.patients.filter(p => p.name.toLowerCase().includes(searchInput));

        filtered.forEach(p => {
            if (p.status === 'Critical') criticalCount++;
            
            const row = `
                <tr>
                    <td>#${p.id}</td>
                    <td>${p.name}<br><small>${p.disease}</small></td>
                    <td class="${p.status === 'Critical' ? 'status-critical' : 'status-stable'}">${p.status}</td>
                    <td>${p.fee} ৳</td>
                    <td class="action-btns">
                        <button class="del-btn" onclick="hospital.release(${p.id})">Discharge</button>
                    </td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });

        // Update Stats
        document.getElementById('count-total')!.innerText = this.patients.length.toString();
        document.getElementById('count-critical')!.innerText = criticalCount.toString();
        document.getElementById('count-revenue')!.innerText = this.totalRevenue + " ৳";
    }
}

// Initialize Globally for HTML access
const hospital = new HospitalManager();