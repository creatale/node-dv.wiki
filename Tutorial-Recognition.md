This tutorial assumes that your documents are *clean*. If your documents look paper-ish, luminace is bad, little to no ink was used while printing on form papers with random of offsets or other funny real world problems you should read the tutorial about [preprocessing](https://github.com/creatale/node-dv/wiki/Tutorial-Preprocessing) first. We'll be using the following screenshot for this tutorial:

<p align="center">
  <img src="images/screen-form.png" alt="Example form (screenshot)" />
</p>

## Dealing with page layout

Articles have text, drawings, tables and page numbers. Forms have labels and all sorts of fields. These diffrent types of content need to be handled diffrently and thus you have to deal with page layout.

(TODO: rewrite this section for new image)

We'll take a very simple approach to page layout here. Let's start by [thinning](http://en.wikipedia.org/wiki/Thinning_(morphology%29) the thresholded image; basically, this makes thin white lines even thinner. We can then dilate the remaining gaps away to get a set of region blobs:

<p align="center">
  <img src="images/Example-1.png" alt="Page segmentation example" />
</p>

As you can see, the QR-Code and its framing rectangle have almost touched. But no worry, we can separate them again: by doing a [distance transform](http://en.wikipedia.org/wiki/Distance_transform) we get a kind of height map, where each pixel contains the shortest distance to a white pixel (first image). Thresholding *this* image will then effectively remove all elements with less than the specified width – voilá, the border is gone. Of course, this will also cut off the borders of larger elements, but we can mostly restore them by using erode (second image). Finally we're ready to get rectangles for cropping, by computing the connected components (and if we overcompensate in the 'erode' step, we even get a neat margin around our detected elements, as shown in the last image).

<p align="center">
  <img src="images/Example-2.png" alt="Page segmentation example" />
</p>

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

## Recognizing text

TODO: You've found a planned, but not yet implemented section. Sorry for the inconvenience.

## Recognizing barcodes

TODO: You've found a planned, but not yet implemented section. Sorry for the inconvenience.

## Recognizing checkboxes

TODO: You've found a planned, but not yet implemented section. Sorry for the inconvenience.
