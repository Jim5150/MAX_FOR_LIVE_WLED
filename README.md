Just some simple instructions 
Get and ESP32 chip and install WLED , you can install WLED on the ESP32 here https://install.wled.me
Wire it up to your LED strip - theres loads of resources for how to do that so google it :-)
Create a bunch of presets in WLED

Under the ableton directory you'll find a folder called /midi Effects/max Midi Effect/ this depends on how you've installed ableton and Max for Live but you should find it 
Drop the file WLED2.amxd and the http2.js (I really need to change the name of this file :-))  files into the Max Midi Effect folder 

In the http2.js file change your IP to the IP of your WLED 

Open up abletone and find the WLED2 device and drag it in to a midi track as an effect 
You may have to click on the node.script component and point it to http2.js or it may pick it up automatically 

Insert an empty midi clip on that midi channel and draw some notes C1 should activate preset 1 , C#! preset 2 etc... 
So changing the midi notes should change the preset , this works on midi inputs as well , keyboards and controllers 

At the moment this is set to 16 presets but you can edit the http2.js file to increase this 
just change this line :   const maxPreset = 16;  // number of presets you want

HAVE FUN !! 
