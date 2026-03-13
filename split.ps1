$files = @('index.html', 'about.html', 'courses.html', 'why-us.html', 'pricing.html', 'enroll.html')

foreach ($f in $files) {
    $content = [System.IO.File]::ReadAllText("c:\Users\дежурный\Desktop\Новая папка\invest_in_kids\$f")
    
    # Text replacements
    $content = $content.Replace('href="#about"', 'href="about.html"')
    $content = $content.Replace('href="#courses"', 'href="courses.html"')
    $content = $content.Replace('href="#why-us"', 'href="why-us.html"')
    $content = $content.Replace('href="#pricing"', 'href="pricing.html"')
    $content = $content.Replace('href="#contact"', 'href="enroll.html"')
    $content = $content.Replace('href="#"', 'href="index.html"')
    $content = $content.Replace('<span class="number">3+</span>', '<span class="number">20+</span>')
    
    # Find indices
    $idxHero = $content.IndexOf("<!-- Hero Section -->")
    $idxAbout = $content.IndexOf("<!-- About Section -->")
    $idxCourses = $content.IndexOf("<!-- Courses Section -->")
    $idxWhy = $content.IndexOf("<!-- Why Choose Us -->")
    $idxPricing = $content.IndexOf("<!-- Pricing Section -->")
    $idxTestimonials = $content.IndexOf("<!-- Testimonials Section -->")
    $idxContact = $content.IndexOf("<!-- CTA & Contact Section -->")
    $idxFooter = $content.IndexOf("<!-- Footer -->")
    
    if ($idxHero -ne -1 -and $idxFooter -ne -1) {
        $header = $content.Substring(0, $idxHero)
        $hero = $content.Substring($idxHero, $idxAbout - $idxHero)
        $about = $content.Substring($idxAbout, $idxCourses - $idxAbout)
        $courses = $content.Substring($idxCourses, $idxWhy - $idxCourses)
        $why = $content.Substring($idxWhy, $idxPricing - $idxWhy)
        $pricing = $content.Substring($idxPricing, $idxTestimonials - $idxPricing)
        $testimonials = $content.Substring($idxTestimonials, $idxContact - $idxTestimonials)
        $contact = $content.Substring($idxContact, $idxFooter - $idxContact)
        $footer = $content.Substring($idxFooter)
        
        $newContent = $header
        
        if ($f -eq 'index.html') {
            $newContent += $hero + $about
        } elseif ($f -eq 'about.html') {
            $newContent += $about
        } elseif ($f -eq 'courses.html') {
            $newContent += $courses
        } elseif ($f -eq 'why-us.html') {
            $newContent += $why
        } elseif ($f -eq 'pricing.html') {
            $newContent += $pricing
        } elseif ($f -eq 'enroll.html') {
            $newContent += $contact
        }
        
        if ($f -ne 'index.html') {
            $newContent = $newContent.Replace('class="about section"', 'class="about section" style="padding-top:150px;"')
            $newContent = $newContent.Replace('class="courses section bg-light"', 'class="courses section bg-light" style="padding-top:150px;"')
            $newContent = $newContent.Replace('class="why-us section"', 'class="why-us section" style="padding-top:150px;"')
            $newContent = $newContent.Replace('class="pricing section bg-light"', 'class="pricing section bg-light" style="padding-top:150px;"')
            $newContent = $newContent.Replace('class="contact section"', 'class="contact section" style="padding-top:150px;"')
        }
        
        $newContent += $footer
        [System.IO.File]::WriteAllText("c:\Users\дежурный\Desktop\Новая папка\invest_in_kids\$f", $newContent, [System.Text.Encoding]::UTF8)
        Write-Host "Processed $f"
    }
}
