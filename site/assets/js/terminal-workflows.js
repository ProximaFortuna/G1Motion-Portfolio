const terminalWorkflows = [{"id": "deployment", "title": "PICO and three robot-local controllers", "steps": [{"title": "Identify the three onboard systems", "kind": "Terminal capture replay", "caption": "We checked the boot identity of each Jetson before deploying to Zhao, Lugan and Zhang.", "excerpt": "Fleet size:  3\nFLEET CONNECTIVITY: 3/3\nDistinct boot identities: 3\n[PASS] All three humanoids reachable\n[PASS] Three distinct onboard systems verified", "gif": "assets/gifs/deployment-01.gif", "smallGif": "assets/gifs/deployment-01-mobile.gif", "gifSize": [960, 185], "holdMs": 7500, "smallGifSize": [460, 192]}, {"title": "Launch SONIC on each Jetson", "kind": "Terminal capture replay", "caption": "Each launch marker belongs to a different onboard monotonic clock. Elapsed time starts at zero on each machine.", "excerpt": "===== COLLECTING Zhao =====\nT00_launch,4250457758288,0,Launching existing controller\n===== COLLECTING Lugan =====\nT00_launch,5878249370833,0,Launching existing controller\n===== COLLECTING Zhang =====\nT00_launch,955500435882,0,Launching existing controller", "gif": "assets/gifs/deployment-02.gif?v=zhao", "smallGif": "assets/gifs/deployment-02-mobile.gif?v=zhao", "gifSize": [960, 214], "holdMs": 8500, "smallGifSize": [460, 270]}, {"title": "Load models and local references", "kind": "Terminal capture replay", "caption": "Zhao’s controller loaded its observation configuration, inference models and 51-motion library.", "excerpt": "[INFO] Using observation config: policy/release/observation_config.yaml\n[INFO] Using encoder file: policy/release/model_encoder.onnx\n[INFO] Using planner file: planner/target_vel/V2/planner_sonic.onnx\nReading motion data from CSV files in: reference/sync_gallery90/\nFound 51 motion folders\n✓ Motion data loaded successfully!", "gif": "assets/gifs/deployment-03.gif", "smallGif": "assets/gifs/deployment-03-mobile.gif", "gifSize": [960, 214], "holdMs": 8900, "smallGifSize": [460, 296]}, {"title": "Prepare the inference engines", "kind": "Terminal capture replay", "caption": "The controller initialized the policy and encoder, captured their CUDA graphs, and loaded the TensorRT planner.", "excerpt": "✓ Policy engine initialized successfully!\n✓ Control policy CUDA graph captured successfully!\n✓ Encoder initialized successfully!\n✓ Encoder CUDA graph captured successfully!\n✓ TensorRT planner model loaded successfully!", "gif": "assets/gifs/deployment-04.gif", "smallGif": "assets/gifs/deployment-04-mobile.gif", "gifSize": [960, 185], "holdMs": 8500, "smallGifSize": [460, 270]}, {"title": "Reach controller readiness", "kind": "Terminal capture replay", "caption": "All three controllers reported readiness. Initialization took 22.1 s on Zhao, 27.5 s on Lugan and 27.7 s on Zhang.", "excerpt": "===== COLLECTING Zhao =====\nT12_initialization_complete,4272574765718,22117.00743,Init Done\n===== COLLECTING Lugan =====\nT12_initialization_complete,5905788701705,27539.330872,Init Done\n===== COLLECTING Zhang =====\nT12_initialization_complete,983176133424,27675.697542,Init Done", "gif": "assets/gifs/deployment-05.gif?v=zhao", "smallGif": "assets/gifs/deployment-05-mobile.gif?v=zhao", "gifSize": [960, 214], "holdMs": 8500, "smallGifSize": [460, 270]}, {"title": "Teleoperate all three G1s with PICO", "kind": "Author observation", "caption": "One PICO operator supplied live input to Zhao, Lugan and Zhang during the three-robot demonstration.", "excerpt": "One operator used the PICO headset and handheld controllers to teleoperate three physical G1 humanoids simultaneously. Each robot ran its own SONIC controller on its onboard Jetson Orin NX.", "gif": "assets/gifs/deployment-06.gif", "smallGif": "assets/gifs/deployment-06-mobile.gif", "gifSize": [960, 127], "holdMs": 7500, "smallGifSize": [460, 192]}]}, {"id": "execution", "title": "Scheduled motion execution", "steps": [{"title": "Select the same reference", "kind": "Terminal capture replay", "caption": "The motion selector confirmed the chosen reference on each controller before handing off to the scheduler.", "excerpt": "TARGET: 009__230411__victory_dance_robot_dance_180_R_003__A306\nPASS Zhao: 19 009__230411__victory_dance_robot_dance_180_R_003__A306\nPASS Zhang: 19 009__230411__victory_dance_robot_dance_180_R_003__A306\nPASS Lugan: 19 009__230411__victory_dance_robot_dance_180_R_003__A306\nPASS: ALL THREE CONFIRMED: 009__230411__victory_dance_robot_dance_180_R_003__A306", "gif": "assets/gifs/execution-01.gif?v=zhao", "smallGif": "assets/gifs/execution-01-mobile.gif?v=zhao", "gifSize": [960, 214], "holdMs": 9300, "smallGifSize": [460, 322]}, {"title": "Prepare and verify content", "kind": "Terminal capture replay", "caption": "PREPARE obtained a fresh selection, a 639-frame length and a matching content digest from every agent.", "excerpt": "READY Zhao: index 19, 009__230411__victory_dance_robot_dance_180_R_003__A306, 639 frames, sha=b91f071c1a3c\nREADY Zhang: index 19, 009__230411__victory_dance_robot_dance_180_R_003__A306, 639 frames, sha=b91f071c1a3c\nREADY Lugan: index 19, 009__230411__victory_dance_robot_dance_180_R_003__A306, 639 frames, sha=b91f071c1a3c\nPASS: 3/3 agents verified same SONIC-selected motion and content digest", "gif": "assets/gifs/execution-02.gif?v=zhao", "smallGif": "assets/gifs/execution-02-mobile.gif?v=zhao", "gifSize": [960, 301], "holdMs": 9700, "smallGifSize": [460, 348]}, {"title": "Check the clocks", "kind": "Terminal capture replay", "caption": "The coordinator estimated each clock offset from its lowest-round-trip exchange before accepting the deadline.", "excerpt": "CLOCK Zhao: approximate offset=0.7 ms, RTT=5.3 ms\nCLOCK Zhang: approximate offset=1.7 ms, RTT=4.1 ms\nCLOCK Lugan: approximate offset=-3.7 ms, RTT=1.5 ms", "gif": "assets/gifs/execution-03.gif?v=zhao", "smallGif": "assets/gifs/execution-03-mobile.gif?v=zhao", "gifSize": [960, 127], "holdMs": 7500, "smallGifSize": [460, 192]}, {"title": "Arm the local deadlines", "kind": "Terminal capture replay", "caption": "Each agent mapped the common wall-clock target to a local monotonic deadline and acknowledged ARM.", "excerpt": "ARMED Zhao\nARMED Zhang\nARMED Lugan", "gif": "assets/gifs/execution-04.gif?v=zhao", "smallGif": "assets/gifs/execution-04-mobile.gif?v=zhao", "gifSize": [960, 127], "holdMs": 7500, "smallGifSize": [460, 114]}, {"title": "Commit the transaction", "kind": "Terminal capture replay", "caption": "COMMIT authorized the pending start on all three agents. The coordinator kept sending heartbeats until dispatch.", "excerpt": "COMMITTED Zhao\nCOMMITTED Zhang\nCOMMITTED Lugan\nCOMMITTED ALL, scheduled T at unix 1795565983.697692", "gif": "assets/gifs/execution-05.gif?v=zhao", "smallGif": "assets/gifs/execution-05-mobile.gif?v=zhao", "gifSize": [960, 156], "holdMs": 7500, "smallGifSize": [460, 166]}, {"title": "Dispatch on the robot", "kind": "Implementation excerpt", "caption": "At the committed deadline, the agent checks the SONIC process and sends its local playback command.", "excerpt": "running_sonic()\nself.play_log_pos=LOG.stat().st_size\nsubprocess.run(['tmux','send-keys','-t',TMUX,'-l','T'],check=True,timeout=1.0)\nself.state='PLAYING';self.start_sent_mono=time.monotonic()", "gif": "assets/gifs/execution-06.gif", "smallGif": "assets/gifs/execution-06-mobile.gif", "gifSize": [960, 185], "holdMs": 7500, "smallGifSize": [460, 192]}, {"title": "Observe playback on all three", "kind": "Terminal capture replay", "caption": "All three SONIC controllers reported playback of the selected reference beginning at frame zero.", "excerpt": "===== Zhao PLAYBACK EVIDENCE =====\nPlaying motion 19 from frame 0 to end (639 total frames)\n===== Lugan PLAYBACK EVIDENCE =====\nPlaying motion 19 from frame 0 to end (639 total frames)\n===== Zhang PLAYBACK EVIDENCE =====\nPlaying motion 19 from frame 0 to end (639 total frames)", "gif": "assets/gifs/execution-07.gif?v=zhao", "smallGif": "assets/gifs/execution-07-mobile.gif?v=zhao", "gifSize": [960, 214], "holdMs": 8500, "smallGifSize": [460, 270]}]}, {"id": "teleoperation", "title": "MOXI reference streaming", "steps": [{"title": "Open the suit input path", "kind": "Bridge implementation", "caption": "The bridge registers the MOXI update callback and starts acquisition in the background.", "excerpt": "robot = RobotData(CHANNEL)\nreceiver = MxRobotReceiver(robot, MOXIReceiverCfg(channel=CHANNEL))\nreceiver.AddOnUpdateListener(callback)\n    receiver.StartSystem()\n    receiver.StartBackgroundUpdate()", "gif": "assets/gifs/teleoperation-01.gif", "smallGif": "assets/gifs/teleoperation-01-mobile.gif", "gifSize": [960, 185], "holdMs": 7500, "smallGifSize": [460, 192]}, {"title": "Calibrate joint offsets and heading", "kind": "Bridge implementation", "caption": "During neutral calibration we collect distinct joint and heading samples. The bridge uses the joint medians and circular mean of heading to establish the wearer’s reference pose.", "excerpt": "snapshots.append(q.copy())\nheads.append(heading)\ncalibrated = np.median(np.stack(snapshots), axis=0)\ninitial_yaw = math.atan2(np.mean(np.sin(heads)), np.mean(np.cos(heads)))", "gif": "assets/gifs/teleoperation-02.gif", "smallGif": "assets/gifs/teleoperation-02-mobile.gif", "gifSize": [960, 156], "holdMs": 7700, "smallGifSize": [460, 218]}, {"title": "Publish a rolling reference", "kind": "Bridge implementation", "caption": "Each publisher tick constructs joint targets and velocities, serializes them with relative heading and sends the packet without blocking on a subscriber.", "excerpt": "predicted, vel = generator.generate(target, trend_v, trend_a,\n                                     confidence, now, mode,\n                                     calibrated, index)\n    packet = encode_packet(index, predicted, vel,\n                           wrap_pi(heading-initial_yaw), args.horizon)\n    if pub is not None:\n        pub.send(packet, zmq.NOBLOCK)", "gif": "assets/gifs/teleoperation-03.gif", "smallGif": "assets/gifs/teleoperation-03-mobile.gif", "gifSize": [960, 243], "holdMs": 10500, "smallGifSize": [460, 400]}, {"title": "Read successive reference updates", "kind": "Recorded publisher rows", "caption": "In standing mode the reference frame index advances while the forecast displacement stays at zero.", "excerpt": "time_monotonic,mode,seq,source_age_ms,frame_index,overlap_peak_rad,max_pred_delta_rad\n8847.772753,stand,47385,10.94,0,0.00000,0.00000\n8847.792713,stand,47386,14.33,1,0.00000,0.00000\n8847.812753,stand,47388,1.10,2,0.00000,0.00000", "gif": "assets/gifs/teleoperation-04.gif", "smallGif": "assets/gifs/teleoperation-04-mobile.gif", "gifSize": [960, 185], "holdMs": 8500, "smallGifSize": [460, 270]}, {"title": "Inspect publisher cadence", "kind": "Recovery transcript", "caption": "Across three publisher traces, longer intervals brought the sustained rate to about 40 updates/s. The median interval was 20 ms.", "excerpt": "39.899–40.012 logged updates/s. 20.000 ms median interval.\nP99 publisher interval ~160 ms. Median local source age 10.43–11.54 ms.", "gif": "assets/gifs/teleoperation-05.gif", "smallGif": "assets/gifs/teleoperation-05-mobile.gif", "gifSize": [960, 127], "holdMs": 7500, "smallGifSize": [460, 192]}, {"title": "Confirm receipt on physical endpoints", "kind": "Recovery transcript", "caption": "Monitors on Zhao and Lugan each decoded about 50 reference packets/s in separate observation windows.", "excerpt": "Separate monitor observations: Zhao 7,750 packets / 155.0 s.\n                               Lugan 1,400 packets / 28.0 s.", "gif": "assets/gifs/teleoperation-06.gif?v=zhao", "smallGif": "assets/gifs/teleoperation-06-mobile.gif?v=zhao", "gifSize": [960, 127], "holdMs": 7500, "smallGifSize": [460, 140]}, {"title": "Select SONIC’s live reference input", "kind": "Recorded controller configuration", "caption": "Lugan’s controller loads the encoder and decoder and subscribes to the pose topic over ZeroMQ.", "excerpt": "policy/release/model_decoder.onnx \\\n--encoder-file policy/release/model_encoder.onnx \\\n--input-type zmq \\\n--zmq-port 5556 \\\n--zmq-topic pose", "gif": "assets/gifs/teleoperation-07.gif", "smallGif": "assets/gifs/teleoperation-07-mobile.gif", "gifSize": [960, 185], "holdMs": 7500, "smallGifSize": [460, 192]}, {"title": "Follow the wearer", "kind": "Hardware record", "caption": "On hardware, the MOXI-to-SONIC bridge supported upper-body teleoperation with one wearer and either one or two G1 humanoids.", "excerpt": "Both Zhao and Lugan received and parsed the live stream using read-only Python monitors.\nA physical G1 responded to live suit input. Upper-body tracking was reported as good.", "gif": "assets/gifs/teleoperation-08.gif?v=zhao", "smallGif": "assets/gifs/teleoperation-08-mobile.gif?v=zhao", "gifSize": [960, 156], "holdMs": 7500, "smallGifSize": [460, 192]}]}];
class G1TerminalWorkflows extends HTMLElement {
  connectedCallback() {
    if (this.childElementCount) return;
    const selected = terminalWorkflows.find(flow => flow.id === this.dataset.workflow);
    const flows = selected ? [selected] : terminalWorkflows;
    this.setAttribute('role', 'region');
    this.setAttribute('aria-label', selected ? selected.title : 'Terminal workflows');
    const button = (label, action) => {
      const node = document.createElement('button');
      node.type = 'button';
      node.textContent = label;
      node.addEventListener('click', action);
      return node;
    };
    this.innerHTML = `
      <div class="tw-workflows" role="group" aria-label="Operational workflow"></div>
      <div class="tw-console">
        <div class="tw-strip"><span class="tw-kind"></span><span class="tw-count"></span></div>
        <h3 class="tw-title"></h3>
        <picture class="tw-picture"><source media="(max-width: 580px)"><img loading="lazy" alt=""></picture>
        <pre class="tw-excerpt" tabindex="0" hidden></pre>
      </div>
      <p class="tw-caption"></p><label class="tw-jump">Operational state <select></select></label>
      <div class="tw-controls"><div class="tw-steps" role="group" aria-label="Browse states"></div>
        <button type="button" class="tw-mode"></button><a class="tw-gif" download>Download replay GIF</a></div>`;
    const get = selector => this.querySelector(selector);
    const menu = get('.tw-workflows');
    let group = 0;
    let step = 0;
    let timer;
    let textOnly = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const picture = get('.tw-picture');
    const replay = picture.querySelector('img');
    const compact = picture.querySelector('source');
    const mode = get('.tw-mode');
    const selector = get('.tw-jump select');
    selector.addEventListener('change', () => { stop(); step = Number(selector.value); draw(); });
    const stop = () => {
      clearTimeout(timer);
      timer = undefined;
      play.textContent = 'Play sequence';
      play.setAttribute('aria-pressed', 'false');
    };
    const draw = () => {
      const flow = flows[group];
      const state = flow.steps[step];
      if (selector.dataset.flow !== flow.id) {
        selector.replaceChildren(...flow.steps.map((item,i) => new Option(item.title,String(i))));
        selector.dataset.flow = flow.id;
      }
      selector.value = String(step);
      [...menu.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === group)));
      get('.tw-kind').textContent = state.kind;
      get('.tw-count').textContent = (step + 1) + ' / ' + flow.steps.length;
      get('.tw-title').textContent = state.title;
      get('.tw-excerpt').textContent = state.excerpt;
      get('.tw-caption').textContent = state.caption;
      picture.hidden = textOnly;
      get('.tw-excerpt').hidden = !textOnly;
      mode.textContent = textOnly ? 'Show animated replay' : 'Pause and read';
      if (textOnly) {
        compact.removeAttribute('srcset');
        replay.removeAttribute('src');
      } else {
        [compact.width, compact.height] = state.smallGifSize;
        [replay.width, replay.height] = state.gifSize;
        compact.srcset = state.smallGif;
        replay.src = state.gif;
        replay.alt = state.kind + '. ' + state.excerpt;
      }
      get('.tw-gif').href = 'assets/gifs/terminal-' + flow.id + '.gif?v=zhao';
      back.disabled = step === 0;
      next.disabled = step === flow.steps.length - 1;
    };
    const jump = amount => {
      stop();
      step = Math.max(0, Math.min(step + amount, flows[group].steps.length - 1));
      draw();
    };
    const back = button('Previous', () => jump(-1));
    const next = button('Next', () => jump(1));
    const play = button('Play sequence', () => {
      if (timer) { stop(); return; }
      if (step === flows[group].steps.length - 1) step = 0;
      draw();
      play.textContent = 'Pause';
      play.setAttribute('aria-pressed', 'true');
      const advance = () => {
        timer = setTimeout(() => {
          if (step === flows[group].steps.length - 1) { stop(); return; }
          step++;
          draw();
          advance();
        }, flows[group].steps[step].holdMs);
      };
      advance();
    });
    mode.addEventListener('click', () => {
      stop();
      textOnly = !textOnly;
      draw();
    });
    play.setAttribute('aria-pressed', 'false');
    if (selected) {
      menu.remove();
    } else {
      flows.forEach((flow, i) => menu.append(button(flow.title, () => {
        stop();
        group = i;
        step = 0;
        draw();
      })));
    }
    get('.tw-steps').append(back, next, play);
    get('.tw-title').setAttribute('aria-live', 'polite');
    this.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault(); jump(event.key === 'ArrowRight' ? 1 : -1);
      }
    });
    this.stopReplay = stop;
    draw();
  }
  disconnectedCallback() { this.stopReplay?.(); }
}
customElements.define('g1-terminal-workflows', G1TerminalWorkflows);
