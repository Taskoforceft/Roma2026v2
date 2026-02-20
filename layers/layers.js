var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_Roma2026_1 = new ol.format.GeoJSON();
var features_Roma2026_1 = format_Roma2026_1.readFeatures(json_Roma2026_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Roma2026_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Roma2026_1.addFeatures(features_Roma2026_1);
var lyr_Roma2026_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Roma2026_1, 
                style: style_Roma2026_1,
                popuplayertitle: 'Roma 2026',
                interactive: true,
    title: 'Roma 2026<br />\
    <img src="styles/legend/Roma2026_1_0.png" /> Eglise<br />\
    <img src="styles/legend/Roma2026_1_1.png" /> Musee<br />\
    <img src="styles/legend/Roma2026_1_2.png" /> Parc<br />\
    <img src="styles/legend/Roma2026_1_3.png" /> Place<br />\
    <img src="styles/legend/Roma2026_1_4.png" /> Restaurant<br />\
    <img src="styles/legend/Roma2026_1_5.png" /> <br />' });

lyr_GoogleRoad_0.setVisible(true);lyr_Roma2026_1.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_Roma2026_1];
lyr_Roma2026_1.set('fieldAliases', {'Name': 'Name', 'Description': 'Description', 'Type': 'Type', 'Y': 'Y', 'X': 'X', });
lyr_Roma2026_1.set('fieldImages', {'Name': 'TextEdit', 'Description': 'TextEdit', 'Type': 'TextEdit', 'Y': 'TextEdit', 'X': 'TextEdit', });
lyr_Roma2026_1.set('fieldLabels', {'Name': 'no label', 'Description': 'no label', 'Type': 'no label', 'Y': 'hidden field', 'X': 'hidden field', });
lyr_Roma2026_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});