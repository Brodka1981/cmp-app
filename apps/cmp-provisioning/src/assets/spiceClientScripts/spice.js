import * as SpiceHtml5 from './main.js';

var sc;

export function spice_error(e) {
    disconnect();
}

function spice_set_cookie(name, value, days) {
    var date, expires;
    date = new Date();
    date.setTime(date.getTime() + (days*24*60*60*1000));
    expires = "; expires=" + date.toGMTString();
    document.cookie = name + "=" + value + expires + "; path=/";
};


export function connect(host, token) {

    var scheme, uri;

    spice_set_cookie('token', token, 1);
	

    if ((!host)) {
        console.log("must set host and token");
        return;
    }

    if (sc) {
        sc.stop();    
        sc = null;
        //return; Reload Function    
    }

    if(host.startsWith("https://"))
    {
        scheme = "wss://";
        host = host.replace("https://", "")
    }
    else if(host.startsWith("http://"))
    {
        scheme = "ws://";
        host = host.replace("http://", "")
    }
    else
    {
        scheme = "ws://";
    }
    
    uri = scheme + host

    try {
        sc = new SpiceHtml5.SpiceMainConn({
            uri: uri, 
            screen_id: "spice-screen", 
            dump_id: "debug-div",
            message_id: "message-div", 
            password: '', 
            onerror: spice_error, 
            onagent: agent_connected
        });
    }
    catch (e) {
        alert(e.toString());
        disconnect();
    }

}

export function disconnect() {
    console.log(">> disconnect");
    if (sc) {
        sc.stop();
    }
    if (window.File && window.FileReader && window.FileList && window.Blob) {
        var spice_xfer_area = document.getElementById('spice-xfer-area');
        if (spice_xfer_area != null) {
            document.getElementById('spice-area').removeChild(spice_xfer_area);
        }
        document.getElementById('spice-area').removeEventListener('dragover', SpiceHtml5.handle_file_dragover, false);
        document.getElementById('spice-area').removeEventListener('drop', SpiceHtml5.handle_file_drop, false);
    }
    console.log("<< disconnect");
}

export function agent_connected(sc) {
    window.addEventListener('resize', SpiceHtml5.handle_resize);
    window.spice_connection = this;

    SpiceHtml5.resize_helper(this);

    if (window.File && window.FileReader && window.FileList && window.Blob) {
        var spice_xfer_area = document.createElement("div");
        spice_xfer_area.setAttribute('id', 'spice-xfer-area');
        document.getElementById('spice-area').appendChild(spice_xfer_area);
        document.getElementById('spice-area').addEventListener('dragover', SpiceHtml5.handle_file_dragover, false);
        document.getElementById('spice-area').addEventListener('drop', SpiceHtml5.handle_file_drop, false);
    }
    else {
        console.log("File API is not supported");
    }
    
    //document.getElementById('sendCtrlAltDel').addEventListener('click', function(){ SpiceHtml5.sendCtrlAltDel(sc); console.log('sendCtrlAltDel'); });
}

export function sendCtrlAltDel() {   
    if (sc) { 
        SpiceHtml5.sendCtrlAltDel(sc);
    }
}