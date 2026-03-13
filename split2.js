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

function extractSection(content, startMarker, endMarker) {
    const start = content.indexOf(startMarker);
    const end = content.indexOf(endMarker);
    if (start !== -1 && end !== -1) {
        return content.substring(start, end);
    }
    return "";
}

try {
    let content = fs.readFileSync('index.html', 'utf8');

    // 1. Update 3+ to 20+
    content = content.replace('<span class="number">3+</span>', '<span class="number">20+</span>');

    // 2. Update navigation
    content = content.replace(/<div class="nav-links" id="nav-links">[\s\S]*?<\/div>/, navReplace);

    // 3. Fix footer links
    content = content.replace(/href="#home"/g, 'href="index.html"');
    content = content.replace(/href="#about"/g, 'href="about.html"');
    content = content.replace(/href="#courses"/g, 'href="courses.html"');
    content = content.replace(/href="#why-us"/g, 'href="why-us.html"');
    content = content.replace(/href="#pricing"/g, 'href="pricing.html"');
    content = content.replace(/href="#contact"/g, 'href="enroll.html"');

    // 4. Extract sections
    const hero = extractSection(content, '<!-- Hero Section -->', '<!-- About Section -->');
    const about = extractSection(content, '<!-- About Section -->', '<!-- Courses Section -->');
    const courses = extractSection(content, '<!-- Courses Section -->', '<!-- Why Choose Us -->');
    const whyUs = extractSection(content, '<!-- Why Choose Us -->', '<!-- Pricing Section -->');
    const pricing = extractSection(content, '<!-- Pricing Section -->', '<!-- Testimonials Section -->');
    const testimonials = extractSection(content, '<!-- Testimonials Section -->', '<!-- CTA & Contact Section -->');
    const contact = extractSection(content, '<!-- CTA & Contact Section -->', '<!-- Footer -->');

    const headerEnd = content.indexOf('<!-- Hero Section -->');
    const header = content.substring(0, headerEnd);
    const footerStart = content.indexOf('<!-- Footer -->');
    const footer = content.substring(footerStart);

    function addPadding(htmlStr) {
        return htmlStr.replace('class="about section"', 'class="about section" style="padding-top:150px;"')
                      .replace('class="courses section bg-light"', 'class="courses section bg-light" style="padding-top:150px;"')
                      .replace('class="why-us section"', 'class="why-us section" style="padding-top:150px;"')
                      .replace('class="pricing section bg-light"', 'class="pricing section bg-light" style="padding-top:150px;"')
                      .replace('class="contact section"', 'class="contact section" style="padding-top:150px;"');
    }

    for (let file of files) {
        let pageContent = '';
        if (file === 'index.html') {
            pageContent = header + hero + about + footer;
        } else if (file === 'about.html') {
            pageContent = header + addPadding(about) + footer;
        } else if (file === 'courses.html') {
            pageContent = header + addPadding(courses) + footer;
        } else if (file === 'why-us.html') {
            pageContent = header + addPadding(whyUs) + footer;
        } else if (file === 'pricing.html') {
            pageContent = header + addPadding(pricing) + footer;
        } else if (file === 'enroll.html') {
            pageContent = header + addPadding(contact) + footer;
        }
        
        fs.writeFileSync(file, pageContent, 'utf8');
    }
    console.log("Successfully split and updated files!");
} catch (e) {
    console.error(e);
}
