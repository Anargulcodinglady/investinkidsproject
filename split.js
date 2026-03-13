const fs = require('fs');
const files = ['index.html', 'about.html', 'courses.html', 'why-us.html', 'pricing.html', 'enroll.html'];

const navReplace = `            <div class="nav-links" id="nav-links">
                <a href="index.html" class="nav-link">Home</a>
                <a href="about.html" class="nav-link">About</a>
                <a href="courses.html" class="nav-link">Courses</a>
                <a href="why-us.html" class="nav-link">Why Us</a>
                <a href="pricing.html" class="nav-link">Pricing</a>
                <a href="enroll.html" class="btn btn-primary nav-btn">Enroll Now</a>
            </div>`;

for (let file of files) {
    let content = fs.readFileSync(file, 'utf8');
    
    // Replace navbar menu
    content = content.replace(/<div class="nav-links" id="nav-links">[\s\S]*?<\/div>/, navReplace);
    
    // Fix footer links as well
    content = content.replace(/href="#home"/g, 'href="index.html"');
    content = content.replace(/href="#about"/g, 'href="about.html"');
    content = content.replace(/href="#courses"/g, 'href="courses.html"');
    content = content.replace(/href="#why-us"/g, 'href="why-us.html"');
    content = content.replace(/href="#pricing"/g, 'href="pricing.html"');
    content = content.replace(/href="#contact"/g, 'href="enroll.html"');
    content = content.replace(/href="#"/g, 'href="index.html"');
    
    // Function to extract a whole section reliably using its HTML comment markers
    const extractSection = (startMarker, endMarker) => {
        const startIdx = content.indexOf(startMarker);
        const endIdx = content.indexOf(endMarker);
        if (startIdx !== -1 && endIdx !== -1) {
            return content.substring(startIdx, endIdx);
        }
        return '';
    };

    const hero = extractSection('<!-- Hero Section -->', '<!-- About Section -->');
    const about = extractSection('<!-- About Section -->', '<!-- Courses Section -->');
    const courses = extractSection('<!-- Courses Section -->', '<!-- Why Choose Us -->');
    const whyUs = extractSection('<!-- Why Choose Us -->', '<!-- Pricing Section -->');
    const pricing = extractSection('<!-- Pricing Section -->', '<!-- Testimonials Section -->');
    const contact = extractSection('<!-- CTA & Contact Section -->', '<!-- Footer -->');
    
    const header = content.substring(0, content.indexOf('<!-- Hero Section -->'));
    const footer = content.substring(content.indexOf('<!-- Footer -->'));
    
    let newContent = header;
    
    if (file === 'index.html') {
        newContent += hero + about; 
    } else if (file === 'about.html') {
        // give about a pt-5 so it isn't hidden by navbar
        newContent += about;
    } else if (file === 'courses.html') {
        newContent += courses;
    } else if (file === 'why-us.html') {
        newContent += whyUs;
    } else if (file === 'pricing.html') {
        newContent += pricing;
    } else if (file === 'enroll.html') {
        newContent += contact;
    }
    
    // Apply extra padding for pages without hero to push content below fixed navbar
    if (file !== 'index.html') {
        newContent = newContent.replace('class="about section"', 'class="about section" style="padding-top:150px;"')
                               .replace('class="courses section bg-light"', 'class="courses section bg-light" style="padding-top:150px;"')
                               .replace('class="why-us section"', 'class="why-us section" style="padding-top:150px;"')
                               .replace('class="pricing section bg-light"', 'class="pricing section bg-light" style="padding-top:150px;"')
                               .replace('class="contact section"', 'class="contact section" style="padding-top:150px;"');
    }
    
    newContent += footer;
    fs.writeFileSync(file, newContent, 'utf8');
}
