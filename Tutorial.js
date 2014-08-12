var dv = require('dv');
var fs = require('fs');

// Writes a list of images after the filename argument into one file.
var writeImages = function(filename){
    var images = Array.prototype.slice.call(arguments, 1);
    var totalWidth = 0;
    var totalHeight = 0;
    for (var i in images) {
        totalWidth += images[i].width;
        totalHeight = Math.max(totalHeight, images[i].height);
    }
    var totalImage = new dv.Image(totalWidth, totalHeight, 32);
    var offsetX = 0;
    for (var i in images) {
        totalImage.drawImage(images[i].toColor(), offsetX, 0, images[i].width, images[i].height);
        offsetX += images[i].width;
    }
    fs.writeFileSync(filename, totalImage.toBuffer('png'));
}

// Load the source image.
var form = new dv.Image('png', fs.readFileSync(__dirname + '/images/screen-form.png'));

// Threshold image and close it a little.
var thresholded = form.threshold(224);
var closed = thresholded.close(7, 7);

writeImages('screen-form-1.png',thresholded, closed);
 
// Compute components and render them.
var componentImage = new dv.Image(form.toColor());
var thresholdBoxes = thresholded.connectedComponents(8);
for (var i in thresholdBoxes) {
    componentImage.drawBox(thresholdBoxes[i], 2, 0, 0, 255, 0.3);
}
var closedBoxes = closed.connectedComponents(8);
for (var i in closedBoxes) {
    componentImage.drawBox(closedBoxes[i], 2, 255, 0, 0, 0.7);
}

writeImages('screen-form-2.png', componentImage);

// Find text.
var tesseract = new dv.Tesseract('eng', thresholded);
tesseract.pageSegMode = 'auto_osd';
var words = tesseract.findWords();
var wordsImage = new dv.Image(tesseract.thresholdImage().toColor());
for (var i in words) {
    wordsImage.drawBox(words[i].box, 2, 
        (255 * (words[i].confidence / 100)) | 0,
        (255 * (1 - words[i].confidence / 100)) | 0, 0, 0.7);
}

writeImages('screen-form-3.png', wordsImage);

