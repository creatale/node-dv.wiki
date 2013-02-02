# API Reference

This is the API reference of DocumentVision. It lists all functions that can be called, documents the parameters and provides small code snippets to facilitate learning.

**Note: Since the API is far from final, this page is a work in progress.**

## Image

An `Image` object stores a RGB or grayscale bitmap with 8-bit per channel. Its mostly backed by [Leptonica](http://www.leptonica.com/) and binding functions from it is quite easy.

### Image#constructor()

Creates an empty image.

### Image#constructor(otherImage)

Creates a copy of otherImage.

### Image#constructor('png', buffer)

Creates an image from a Buffer object, that contains the PNG encoded image.

### Image#constructor('rgba', buffer, width, height)

Creates an image from an RGBA buffer (32 bit per pixel) with the specified with and height.

### Image#constructor('rgb', buffer, width, height)

Creates an image from an RGB buffer (24 bit per pixel) with the specified with and height.

### Image#width

Returns the width of the image in pixels.

### Image#height

Returns the height of the image in pixels.

### Image#depth

Returns the depth of the image in bits per pixel.

### Image#invert()

Returns the (boolean) inverse of this image.

### Image#or(otherImage)

Returns the (boolean) union of two images with equal depth, aligning them to the upper left corner.

### Image#and(otherImage)

Returns the (boolean) difference of two images with equal depth, aligning them to the upper left corner.

### Image#xor(otherImage)

Returns the (boolean) exclusive disjunction of two images with equal depth, aligning them to the upper left corner.

### Image#subtract(otherImage)

Returns the set subtraction of two images with equal depth, aligning them to the upper left corner.

### Image#rotate(angle)

Rotates the image around its center by the specified angle in degrees and returns the resulting image.

### Image#scale(scaleX, scaleY)

Scales an image by scaleX and scaleY (1.0 = 100%) and returns the resulting image.

### Image#crop(left, top, width, height)

Crops an image from this image by the specified rectangle and returns the resulting image.

### Image#rankFilter(width, height, rank)

Applies a rank (0.0 ... 1.0) filter of the specified width and height (think of it as radius) to this image and returns the result. If you set rank to 0.5 you'll get a [Median Filter](http://en.wikipedia.org/wiki/Median_filter). Note that this type of filter works best with odd sizes like 3 or 5.

### Image#toGray(redWeight, greenWeight, blueWeight)

Converts an RGB image to grayscale using the specified widths for each channel.

### Image#toGray(selector)

Converts an RGB image to grayscale by selecting either the `'min'` or `'max'` channel.

### Image#erode(width, height)

Applies an [Erode Filter](http://en.wikipedia.org/wiki/Erosion_%28morphology%29) and returns the result.

### Image#dilate(width, height)

Applies an [Dilate Filter](http://en.wikipedia.org/wiki/Dilation_%28morphology%29) and returns the result.

### Image#otsuAdaptiveThreshold(tileWidth, tileHeight, smoothWidth, smoothHeight, scoreFactor)

Applies [Otsu's Method](http://en.wikipedia.org/wiki/Otsu%27s_method) for computing the threshold of a grayscale image. It computes a threshold for each tile of the specified size and performs the threshold operation, resulting in a binary image for each tile. These are stitched into the final result. 

The smooth size controls the a convolution kernel applied to threshold array (use 0 for no smoothing). The score factor controls the fraction of the max. Otsu score (typically 0.1; use 0.0 for standard Otsu). The result is returned as object containing two images:

```javascript
{
	"thresholdValues": Image,
	"image": Image
}
```

### Image#findSkew()

Tries to find the skew of this image. The resulting angle is in degree. The confidence is between 0.0 and 1.0. The result is returned as object:

```javascript
{
	"angle": Number,
	"confidence": Number
}
```

### Image#connectedComponents(connectivity)

Tries to extract connected components (think of flood fill). The connectivity can be specified as 4 or 8 directions. The result is returned as an array of objects:

```javascript
[ {
	"x": Number,
	"y": Number,
	"width": Number,
	"height": Number
} ]
```

### Image#clearBox(x, y, width, height)

**Note: this function actually changes the image!**

Fills a specified rectangle with wite.

### Image#drawBox(x, y, width, height, borderWidth, operation)

**Note: this function actually changes the image!**

Draws a rectangle to this image with the specified border. The possible pixel manipulating operations are `set`, `unset` and `flip`.

### Image#toBuffer('png')

Converts an image to the an PNG encoded buffer.

## Tesseract

### Tesseract#constructor()

### Tesseract#image

### Tesseract#rectangle

### Tesseract#pageSegMode

### Tesseract#clear()

### Tesseract#clearAdaptiveClassifier()

### Tesseract#thresholdImage()

### Tesseract#findRegions()

### Tesseract#findTextLines()

### Tesseract#findWords()

### Tesseract#findSymbols()

### Tesseract#findText(format)

## ZXing

### ZXing#constructor()

### ZXing#image

### ZXing#tryHarder

### ZXing#findCode()

### ZXing#findCodes()

## TickReader

### TickReader#constructor()

### TickReader#getHorizontalProjection()

### TickReader#getVerticalProjection()

### TickReader#locatePeaks()

### TickReader#getFill()

### TickReader#getFillRatio()

### TickReader#checkboxIsChecked()
