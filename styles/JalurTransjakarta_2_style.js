var size = 0;
var placement = 'point';
function categories_JalurTransjakarta_2(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement, textAlign, offsetX, offsetY, overflow, repeat) {
    var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
    switch(valueStr) {
        case '1':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(57,158,60,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 5.38574}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case '11':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(138,33,37,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 5.38574}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case '3':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(156,129,34,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 5.38574}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case '4':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(41,166,135,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 5.38574}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case '5':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(61,89,145,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 5.38574}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case '6':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(143,91,51,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 5.38574}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case '7':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(130,47,158,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 5.38574}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case '12':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(60,145,171,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 5.38574}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case '9':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(128,60,82,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 5.38574}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case '10':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(43,57,161,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 5.38574}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case '2':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(158,58,123,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 5.38574}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case '8':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(143,176,53,1.0)', lineDash: null, lineCap: 'square', lineJoin: 'bevel', width: 5.38574}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;
    }};

var style_JalurTransjakarta_2 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("KORIDOR");
    var labelFont = "10px, sans-serif";
    var labelFill = "#000000";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = 'left';
    var offsetX = 8;
    var offsetY = 3;
    var overflow = false;
    var repeat = 0;
    var placement = 'line';
    if ("" !== null) {
        labelText = String("");
    }
    
    var style = categories_JalurTransjakarta_2(feature, value, size, resolution, labelText,
                          labelFont, labelFill, bufferColor,
                          bufferWidth, placement, textAlign, offsetX, offsetY, overflow, repeat);

    return style;
};
