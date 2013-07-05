# Tutorial: Recognition

(This page is a bit outdated and will be redone soon)

Let's say you want to extract all of those things from our image. Let's start by [thinning](http://en.wikipedia.org/wiki/Thinning_(morphology%29) the thresholded image; basically, this makes thin white lines even thinner. We can then dilate the remaining gaps away to get a set of region blobs:

<p align="center">
  <img src="images/Example-1.png" alt="Page segmentation example" />
</p>

As you can see, the QR-Code and its framing rectangle have almost touched. But no worry, we can separate them again: by doing a [distance transform](http://en.wikipedia.org/wiki/Distance_transform) we get a kind of height map, where each pixel contains the shortest distance to a white pixel (first image). Thresholding *this* image will then effectively remove all elements with less than the specified width – voilá, the border is gone. Of course, this will also cut off the borders of larger elements, but we can mostly restore them by using erode (second image). Finally we're ready to get rectangles for cropping, by computing the connected components (and if we overcompensate in the 'erode' step, we even get a neat margin around our detected elements, as shown in the last image).

<p align="center">
  <img src="images/Example-2.png" alt="Page segmentation example" />
</p>

# Code

If you want to try for yourself, here is the code:

```javascript
var dv = require('dv');
var fs = require('fs');

var barcodes = new dv.Image('png', fs.readFileSync(__dirname + '/fixtures/barcodes.png'));
var open = barcodes.thin('bg', 8, 5).dilate(3, 3);
var openMap = open.distanceFunction(8);
var openMask = openMap.threshold(10).erode(22, 22);
var boxes = openMask.invert().connectedComponents(8);
for (var i in boxes) {
	var boxImage = barcodes.crop(
		boxes[i].x, boxes[i].y,
		boxes[i].width, boxes[i].height);
	// Do something useful with our image.
}
```
