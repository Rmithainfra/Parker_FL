var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_HL_Competitive_fibre_1 = new ol.format.GeoJSON();
var features_HL_Competitive_fibre_1 = format_HL_Competitive_fibre_1.readFeatures(json_HL_Competitive_fibre_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HL_Competitive_fibre_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HL_Competitive_fibre_1.addFeatures(features_HL_Competitive_fibre_1);
var lyr_HL_Competitive_fibre_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HL_Competitive_fibre_1, 
                style: style_HL_Competitive_fibre_1,
                popuplayertitle: 'HL_Competitive_fibre',
                interactive: true,
                title: '<img src="styles/legend/HL_Competitive_fibre_1.png" /> HL_Competitive_fibre'
            });
var format_HL_ROE_BuildArea_2 = new ol.format.GeoJSON();
var features_HL_ROE_BuildArea_2 = format_HL_ROE_BuildArea_2.readFeatures(json_HL_ROE_BuildArea_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HL_ROE_BuildArea_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HL_ROE_BuildArea_2.addFeatures(features_HL_ROE_BuildArea_2);
var lyr_HL_ROE_BuildArea_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HL_ROE_BuildArea_2, 
                style: style_HL_ROE_BuildArea_2,
                popuplayertitle: 'HL_ROE_BuildArea',
                interactive: true,
                title: '<img src="styles/legend/HL_ROE_BuildArea_2.png" /> HL_ROE_BuildArea'
            });
var format_HL_fibre_3 = new ol.format.GeoJSON();
var features_HL_fibre_3 = format_HL_fibre_3.readFeatures(json_HL_fibre_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HL_fibre_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HL_fibre_3.addFeatures(features_HL_fibre_3);
var lyr_HL_fibre_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HL_fibre_3, 
                style: style_HL_fibre_3,
                popuplayertitle: 'HL_fibre',
                interactive: true,
                title: '<img src="styles/legend/HL_fibre_3.png" /> HL_fibre'
            });
var format_LatLONG_4 = new ol.format.GeoJSON();
var features_LatLONG_4 = format_LatLONG_4.readFeatures(json_LatLONG_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LatLONG_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LatLONG_4.addFeatures(features_LatLONG_4);
var lyr_LatLONG_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LatLONG_4, 
                style: style_LatLONG_4,
                popuplayertitle: 'LatLONG',
                interactive: true,
                title: '<img src="styles/legend/LatLONG_4.png" /> LatLONG'
            });

lyr_GoogleHybrid_0.setVisible(true);lyr_HL_Competitive_fibre_1.setVisible(true);lyr_HL_ROE_BuildArea_2.setVisible(true);lyr_HL_fibre_3.setVisible(true);lyr_LatLONG_4.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_HL_Competitive_fibre_1,lyr_HL_ROE_BuildArea_2,lyr_HL_fibre_3,lyr_LatLONG_4];
lyr_HL_Competitive_fibre_1.set('fieldAliases', {'OID_': 'OID_', 'Name': 'Name', 'FolderPath': 'FolderPath', 'SymbolID': 'SymbolID', 'AltMode': 'AltMode', 'Base': 'Base', 'Clamped': 'Clamped', 'Extruded': 'Extruded', 'Snippet': 'Snippet', 'PopupInfo': 'PopupInfo', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_HL_ROE_BuildArea_2.set('fieldAliases', {'OID_': 'OID_', 'Name': 'Name', 'FolderPath': 'FolderPath', 'SymbolID': 'SymbolID', 'AltMode': 'AltMode', 'Base': 'Base', 'Clamped': 'Clamped', 'Extruded': 'Extruded', 'Snippet': 'Snippet', 'PopupInfo': 'PopupInfo', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_HL_fibre_3.set('fieldAliases', {'OID_': 'OID_', 'Name': 'Name', 'FolderPath': 'FolderPath', 'SymbolID': 'SymbolID', 'AltMode': 'AltMode', 'Base': 'Base', 'Clamped': 'Clamped', 'Extruded': 'Extruded', 'Snippet': 'Snippet', 'PopupInfo': 'PopupInfo', 'Shape_Leng': 'Shape_Leng', });
lyr_LatLONG_4.set('fieldAliases', {'ZipCode': 'ZipCode', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_HL_Competitive_fibre_1.set('fieldImages', {'OID_': 'TextEdit', 'Name': 'TextEdit', 'FolderPath': 'TextEdit', 'SymbolID': 'TextEdit', 'AltMode': 'Range', 'Base': 'TextEdit', 'Clamped': 'Range', 'Extruded': 'Range', 'Snippet': 'TextEdit', 'PopupInfo': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_HL_ROE_BuildArea_2.set('fieldImages', {'OID_': 'TextEdit', 'Name': 'TextEdit', 'FolderPath': 'TextEdit', 'SymbolID': 'TextEdit', 'AltMode': 'Range', 'Base': 'TextEdit', 'Clamped': 'Range', 'Extruded': 'Range', 'Snippet': 'TextEdit', 'PopupInfo': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_HL_fibre_3.set('fieldImages', {'OID_': 'TextEdit', 'Name': 'TextEdit', 'FolderPath': 'TextEdit', 'SymbolID': 'TextEdit', 'AltMode': 'Range', 'Base': 'TextEdit', 'Clamped': 'Range', 'Extruded': 'Range', 'Snippet': 'TextEdit', 'PopupInfo': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_LatLONG_4.set('fieldImages', {'ZipCode': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_HL_Competitive_fibre_1.set('fieldLabels', {'OID_': 'inline label - always visible', 'Name': 'inline label - always visible', 'FolderPath': 'inline label - always visible', 'SymbolID': 'inline label - always visible', 'AltMode': 'inline label - always visible', 'Base': 'inline label - always visible', 'Clamped': 'inline label - always visible', 'Extruded': 'inline label - always visible', 'Snippet': 'inline label - always visible', 'PopupInfo': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_HL_ROE_BuildArea_2.set('fieldLabels', {'OID_': 'inline label - always visible', 'Name': 'inline label - always visible', 'FolderPath': 'inline label - always visible', 'SymbolID': 'inline label - always visible', 'AltMode': 'inline label - always visible', 'Base': 'inline label - always visible', 'Clamped': 'inline label - always visible', 'Extruded': 'inline label - always visible', 'Snippet': 'inline label - always visible', 'PopupInfo': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_HL_fibre_3.set('fieldLabels', {'OID_': 'inline label - always visible', 'Name': 'inline label - always visible', 'FolderPath': 'inline label - always visible', 'SymbolID': 'inline label - always visible', 'AltMode': 'inline label - always visible', 'Base': 'inline label - always visible', 'Clamped': 'inline label - always visible', 'Extruded': 'inline label - always visible', 'Snippet': 'inline label - always visible', 'PopupInfo': 'inline label - always visible', 'Shape_Leng': 'inline label - always visible', });
lyr_LatLONG_4.set('fieldLabels', {'ZipCode': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', });
lyr_LatLONG_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});