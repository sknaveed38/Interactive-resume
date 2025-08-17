document.addEventListener('DOMContentLoaded', () => {
    const resumeForm = document.getElementById('resumeForm');

    // Personal Information
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const summaryInput = document.getElementById('summary');
    const summaryCharCount = document.getElementById('summaryCharCount');

    const previewName = document.getElementById('previewName');
    const previewEmail = document.getElementById('previewEmail');
    const previewPhone = document.getElementById('previewPhone');
    const previewSummary = document.getElementById('previewSummary');

    // Education
    const educationFields = document.getElementById('educationFields');
    const addEducationBtn = document.getElementById('addEducation');
    const previewEducation = document.getElementById('previewEducation');

    // Skills
    const skillsFields = document.getElementById('skillsFields');
    const previewSkills = document.getElementById('previewSkills');

    // Experience
    const experienceFields = document.getElementById('experienceFields');
    const addExperienceBtn = document.getElementById('addExperience');
    const previewExperience = document.getElementById('previewExperience');

    // Buttons
    const clearFormBtn = document.getElementById('clearForm');
    const downloadPdfBtn = document.getElementById('downloadPdf');

    const updatePreview = () => {
        // Personal Info
        previewName.textContent = nameInput.value || 'Your Name';
        previewEmail.textContent = emailInput.value || 'your.email@example.com';
        previewPhone.textContent = phoneInput.value || '123-456-7890';
        previewSummary.textContent = summaryInput.value || 'A brief summary about you...';

        // Education
        previewEducation.innerHTML = '';
        const educationEntries = educationFields.querySelectorAll('.education-entry');
        educationEntries.forEach(entry => {
            const school = entry.querySelector('.school').value;
            const degree = entry.querySelector('.degree').value;
            const year = entry.querySelector('.edu-year').value;
            if (school || degree || year) {
                const eduDiv = document.createElement('div');
                eduDiv.innerHTML = `<strong>${degree || 'Degree'}</strong> at ${school || 'School'} (${year || 'Year'})`;
                previewEducation.appendChild(eduDiv);
            }
        });

        // Skills
        previewSkills.innerHTML = '';
        const selectedSkills = skillsFields.querySelectorAll('.skill:checked');
        selectedSkills.forEach(skill => {
            const skillLi = document.createElement('li');
            skillLi.textContent = skill.value;
            previewSkills.appendChild(skillLi);
        });

        // Experience
        previewExperience.innerHTML = '';
        const experienceEntries = experienceFields.querySelectorAll('.experience-entry');
        experienceEntries.forEach(entry => {
            const company = entry.querySelector('.company').value;
            const jobTitle = entry.querySelector('.job-title').value;
            const jobDesc = entry.querySelector('.job-desc').value;
            if (company || jobTitle || jobDesc) {
                const expDiv = document.createElement('div');
                expDiv.innerHTML = `<h3>${jobTitle || 'Job Title'}</h3><p><strong>${company || 'Company'}</strong></p><p>${jobDesc || 'Description'}</p>`;
                previewExperience.appendChild(expDiv);
            }
        });
    };

    addEducationBtn.addEventListener('click', () => {
        const newEducationEntry = document.createElement('div');
        newEducationEntry.classList.add('education-entry');
        newEducationEntry.innerHTML = `
            <input type="text" class="school" placeholder="School/University">
            <input type="text" class="degree" placeholder="Degree">
            <input type="text" class="edu-year" placeholder="Year">
        `;
        educationFields.appendChild(newEducationEntry);
    });

    addExperienceBtn.addEventListener('click', () => {
        const newExperienceEntry = document.createElement('div');
        newExperienceEntry.classList.add('experience-entry');
        newExperienceEntry.innerHTML = `
            <input type="text" class="company" placeholder="Company">
            <input type="text" class="job-title" placeholder="Job Title">
            <textarea class="job-desc" placeholder="Job Description"></textarea>
        `;
        experienceFields.appendChild(newExperienceEntry);
    });

    summaryInput.addEventListener('input', () => {
        const remaining = summaryInput.maxLength - summaryInput.value.length;
        summaryCharCount.textContent = `${remaining} characters remaining`;
    });

    resumeForm.addEventListener('input', updatePreview);
    resumeForm.addEventListener('change', updatePreview); // For checkboxes

    clearFormBtn.addEventListener('click', () => {
        resumeForm.reset();
        // Reset dynamic fields
        educationFields.innerHTML = `
            <div class="education-entry">
                <input type="text" class="school" placeholder="School/University">
                <input type="text" class="degree" placeholder="Degree">
                <input type="text" class="edu-year" placeholder="Year">
            </div>`;
        experienceFields.innerHTML = `
            <div class="experience-entry">
                <input type="text" class="company" placeholder="Company">
                <input type="text" class="job-title" placeholder="Job Title">
                <textarea class="job-desc" placeholder="Job Description"></textarea>
            </div>`;
        updatePreview();
    });

    downloadPdfBtn.addEventListener('click', () => {
        const preview = document.getElementById('resumePreview');
        const opt = {
            margin:       0.5,
            filename:     'resume.pdf',
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2 },
            jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        html2pdf().from(preview).set(opt).save();
    });

    // Initial preview update
    updatePreview();
});
