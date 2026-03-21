import fs from 'fs';
import https from 'https';
import path from 'path';

const logos = [
    'https://saasly.prebuiltui.com/assets/companies-logo/instagram.svg',
    'https://saasly.prebuiltui.com/assets/companies-logo/framer.svg',
    'https://saasly.prebuiltui.com/assets/companies-logo/microsoft.svg',
    'https://saasly.prebuiltui.com/assets/companies-logo/huawei.svg',
    'https://saasly.prebuiltui.com/assets/companies-logo/walmart.svg',
];

const destDir = path.join(process.cwd(), 'client', 'public', 'companies-logo');

if (!fs.existsSync(destDir)){
    fs.mkdirSync(destDir, { recursive: true });
}

logos.forEach(url => {
    const filename = url.split('/').pop();
    const dest = path.join(destDir, filename);
    const file = fs.createWriteStream(dest);
    https.get(url, function(response) {
        response.pipe(file);
        file.on('finish', function() {
            file.close();  
            console.log('Downloaded', filename);
        });
    }).on('error', function(err) { 
        fs.unlink(dest); 
        console.error('Error downloading', filename, err.message);
    });
});
