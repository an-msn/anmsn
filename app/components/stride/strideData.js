// /stride project page.

export const strideMainVideo = {
  src: "/videos/sample2_annotated_web.mp4",
  poster: "/videos/sample2_annotated_web_poster.jpg",
  caption:
    "Final pipeline render. 1080p @ 60 FPS AR telemetry HUD with calibrated ball tracking, 17-keypoint pose, and live shot diagnostics.",
};

export const strideRepo = {
  name: "stride-tennis",
  license: "AGPL-3.0",
  url: "https://github.com/an-msn/Stride-tennis",
};

export const walkthroughParts = [
  // 1 FUNDAMENTALS

  {
    id: "fundamentals",
    number: "01",
    shortTitle: "Fundamentals",
    kicker: "Part 1 · Setting the context",
    title: "Computer Vision & YOLO Fundamentals",
    summary:
      "How CNNs read 1080p frames, how single-stage YOLO works, why STRIDE breaks the default 640×640 rule, and the hybrid neuro-symbolic design.",
    sections: [
      {
        num: "01",
        heading: 'How does a computer "see" and identify an image?',
        intro:
          "To a computer, a video frame is not a visual scene, it's a 3D numerical tensor of pixel intensities. A standard 1080p frame is represented as a 1920×1080×3 array, where every pixel stores R,G,B values from 0 to 255.",
        bullets: [
          {
            label: "Convolutional layers & feature maps",
            text: "A Convolutional Neural Network (CNN) slides small mathematical filters (kernels) across local patches of the pixel grid, computing dot products to produce feature maps highlighting where specific visual patterns appear.",
          },
          {
            label: "Hierarchical feature extraction",
            text: "Early layers respond to low-level primitives (edges, corners, color gradients), middle layers combine them into textures and geometric parts, and deeper layers assemble complete object shapes.",
          },
          {
            label: "Learned features vs. hand-crafted rules",
            text: "Classical computer vision relies on rigid rules like color thresholding or background subtraction that break under lighting or shadow shifts. CNNs learn visual representations directly from data.",
          },
        ],
      },
      {
        num: "02",
        heading: "YOLO? How does single-stage detection scan an image?",
        intro:
          "YOLO (You Only Look Once) is a family of single-stage object detectors. Unlike two-stage detectors (such as Faster R-CNN) that generate region proposals first and classify them second, YOLO inspects the entire frame and predicts all boxes and classes in a single forward pass.",
        bullets: [
          {
            label: "Backbone (Multi-scale feature extraction)",
            text: "A deep CNN compresses the input into multi-scale feature maps (typically strides 8, 16, and 32). Stride 8 preserves fine spatial detail for small objects, while stride 32 captures broad context.",
          },
          {
            label: "Neck (FPN / PANet)",
            text: "A Feature Pyramid Network (FPN) and Path Aggregation Network (PANet) fuse high-resolution early spatial features with deep semantic features so both small and large objects are represented accurately.",
          },
          {
            label: "Decoupled detection head",
            text: "Splits final prediction into two parallel branches: one regressing bounding-box coordinates (x, y, w, h) and another predicting class probabilities and confidence scores in one unified pass.",
          },
        ],
      },
      {
        num: "03",
        heading: "How are object detection models trained and fine-tuned?",
        intro:
          "Object detectors learn through supervised training: comparing predicted boxes against human-labeled ground truth and iteratively updating internal weights to minimize error.",
        bullets: [
          {
            label: "Labeled datasets & annotations",
            text: "Each training frame pairs with a YOLO .txt file listing every object's class ID and normalized box coordinates (x_center, y_center, width, height).",
          },
          {
            label: "Train / Validation Split (80/20)",
            text: "80% of frames update network weights while 20% stay held out to measure generalization on unseen frames.",
          },
          {
            label: "Iterative loss minimization across epochs",
            text: "Each epoch runs a complete pass through the training set, using a composite localization + classification loss with backpropagation and gradient descent.",
          },
          {
            label: "Evaluation metrics",
            text: "Model quality is measured by Precision (fraction of predictions that are correct), Recall (fraction of true objects found), and mAP50 (Mean Average Precision at 50% IoU overlap).",
          },
          {
            label: "Transfer learning & fine-tuning",
            text: "Rather than training from random weights, engineers start from weights pretrained on COCO and fine-tune on a smaller domain-specific dataset.",
          },
        ],
      },
      {
        num: "04",
        heading:
          "Preprocessing: Why does STRIDE break the default 640×640 rule?",
        intro:
          "By default, YOLO resizes a 1920×1080 (16:9) frame down to 640×640 using letterboxing (adding ~44% black top/bottom padding bars to fit a square). In wall practice, a tennis ball is ~24 px wide near the player and shrinks to ~10 px at the wall - under 640×640 letterboxing, that 10 px ball collapses to ~3.3 px and disappears in stride 8. In STRIDE, we stretch each frame to 1024×1024 via cv2.resize for the ball/racket detector (trained stretched), while yolo26s-pose runs at imgsz=640 on the original unstretched frame.",
        table: {
          headers: [
            "Preprocessing Aspect",
            "Default YOLO (640×640 Letterbox)",
            "STRIDE Detector (1024×1024 via cv2.resize)",
          ],
          rows: [
            [
              "Tensor Utilization",
              "~44% wasted on black padding bars (16:9 in a square)",
              "100% of GPU compute dedicated to court pixels",
            ],
            [
              "Vertical Resolution Kept",
              "Heavily downscaled (~33% of 1080p height)",
              "Preserves ≈95% of native 1080p vertical detail",
            ],
            [
              "Wall-Impact Ball Size",
              "Shrinks 10 px ball to ~3.3 px (lost in stride 8)",
              "Keeps ball large enough for reliable detection",
            ],
            [
              "Coordinate Recovery",
              "Removes padding offset and rescales",
              "Rescales boxes cleanly back to undistorted 1920×1080",
            ],
          ],
        },
      },
      {
        num: "05",
        heading: "Why does STRIDE use a hybrid neuro-symbolic design?",
        intro:
          "Throwing a heavy end-to-end 3D neural network at monocular tennis footage blows past a 4 GB VRAM consumer GPU budget (NVIDIA GTX 1650) and tends to overfit or hallucinate on unseen courts. STRIDE delegates messy 2D visual perception to lightweight CNNs (YOLO26s + YOLO26s-pose) and solves 3D geometry, ball tracking, sub-frame timing, and biomechanics with deterministic physics, projective geometry, and signal processing.",
        bullets: [
          {
            label: "Hardware-accessible",
            text: "Runs 100% offline without cloud APIs or external sensors (tested on an NVIDIA GTX 1650, 4 GB VRAM).",
          },
          {
            label: "Transparent & Court-Agnostic",
            text: "Every estimated speed, wall landing coordinate, and posture cue is grounded in verifiable physical equations rather than opaque black-box guesses.",
          },
        ],
      },
    ],
  },

  // 2 YOLO LAYER

  {
    id: "yolo",
    number: "02",
    shortTitle: "YOLO Layer",
    kicker: "Part 2 · Perception Layer",
    title: "How YOLO Is Used Inside STRIDE",
    summary:
      "Fine-tuning YOLO26s (tennis-ball detection: 0.945 mAP50 on a validation split from my own clips), tracking 17 COCO body joints, and classifying Forehands vs. Backhands.",
    sections: [
      {
        num: "01",
        heading: "Why pretrained YOLO wasn't enough, and how it was fine-tuned",
        intro:
          "Out-of-the-box COCO weights (yolo26s.pt) miss motion-blurred balls near racket contact and mistake white shoes or pale wall marks for tennis balls. STRIDE trains a dedicated 2-class detector (stride_ball_racket_best.pt) for tennis-ball and tennis-racket on frames explicitly stretched to 1024×1024 via cv2.resize (45 epochs, evaluated on a validation split from my own clips).",
        bullets: [
          {
            label: "2 FPS sampling & human-in-the-loop review",
            text: "Samples 60 FPS clips at 2 FPS to remove redundancy, auto-labels with base weights, and strips repeating static wall marks. A custom OpenCV review GUI (--mode review) lets you press m to jump straight to missing-ball frames and manually draw ball (left-drag) or racket (right-drag) boxes before an 80/20 train/val split.",
          },
          {
            label: "Disabling mosaic augmentation (mosaic=0.0)",
            text: "Fine-tuning runs for 45 epochs on cv2.resize-stretched 1024×1024 frames (imgsz=1024, batch=2). Mosaic is disabled (mosaic=0.0) because random downscaling during cropping can make tiny balls undetectable.",
          },
          {
            label:
              "FP32 Stability on consumer hardware (amp=False, half=False)",
            text: "AMP/FP16 is disabled (amp=False, half=False) to avoid known NaN issues on GTX 16-series cards. Enforcing FP32 keeps both training (batch=2) and inference (batch=8) numerically stable within 4 GB VRAM (tested on an NVIDIA GTX 1650).",
          },
        ],
        table: {
          headers: [
            "Custom Fine-Tuned Class (45 epochs, own-clip val split)",
            "mAP50",
            "Precision",
            "Recall / Practical Impact",
          ],
          rows: [
            [
              "tennis-ball",
              "0.945\n(0.762 mAP50-95)",
              "97.5%",
              "94.7% recall on a validation split from my own clips; recovers motion-blurred balls near contact and reduces shoe/wall false positives.",
            ],
            [
              "tennis-racket",
              "0.832",
              "93.6%",
              "78.9% recall on the same validation split; locks contact-side geometry around stroke impact.",
            ],
          ],
        },
      },
      {
        num: "02",
        heading: "How STRIDE tracks player's body movement",
        intro:
          "Alongside the 1024×1024 stretched ball/racket detector, STRIDE runs YOLO26s-pose (yolo26s-pose.pt) at imgsz=640 on the original unstretched frame in Pass 1 (batch=8, FP32). Its parallel keypoint regression head outputs 17 COCO skeletal joints (x, y, confidence) per frame, staying stable even when the player turns sideways into a unit turn.",
        table: {
          headers: ["Body Region", "COCO Keypoints", "Role Inside STRIDE"],
          rows: [
            [
              "Shoulders & Hips",
              "kp 5, 6 & kp 11, 12",
              "Define torso spine centerline and vertical spine length (a scale less affected by sideways turns for contact spacing & depth), plus skirt/hip false-positive masking.",
            ],
            [
              "Elbows & Wrists",
              "kp 7, 8 & kp 9, 10",
              "Locate racket-contact frames in the waist/chest strike zone and drive Forehand vs. Backhand classification.",
            ],
            [
              "Knees & Ankles",
              "kp 13, 14 & kp 15, 16",
              "Measure knee flexion angles across the 220 ms loading window (including contact, f_idx <= stroke_frame + 1), mask shoe/knee false ball detections (40 px), and project ground-plane depth via ankle raycasting.",
            ],
          ],
        },
      },
      {
        num: "03",
        heading: "How STRIDE tells a Forehand from a Backhand",
        intro:
          "Checking which side of the hip or shoulder midline the ball sits on in a single frame fails under diagonal camera angles, inside-out forehands, and cross-body follow-throughs. Instead of a black-box action classifier, STRIDE uses a deterministic 4-Signature Kinematic Classifier (classify_stroke_and_posture) across a [-12, +7] frame window centered on stroke_frame:",
        numbered: [
          {
            label: "Preparation & contact arm side ([-10, 0] frames)",
            text: "Tracks dominant wrist (kp 10) and elbow (kp 8) relative to the torso spine centerline during takeback and impact, blending the median with 80th-percentile forehand extension and 20th-percentile backhand coil.",
          },
          {
            label:
              "Swing follow-through velocity vector ([-10, 0] → [+2, +7] frames)",
            text: "Measures horizontal swing direction across contact. For a right-handed player (--handedness right), a Forehand sweeps Right → Left across the chest (x_prep > x_follow), while a Backhand uncoils Left → Right (x_prep < x_follow).",
          },
          {
            label:
              "Hand dominance & two-handed backhand coupling ([-8, 0] frames)",
            text: "Compares horizontal ordering of dominant (kp 10) vs. non-dominant (kp 9) wrist, and detects two-handed backhand clamping whenever wrist_gap < 0.36× torso spine length on the non-dominant side.",
          },
          {
            label: "Contact-side anchor for wide groundstrokes",
            text: "Computes contact_side_anchor = 0.55 × ball_rel + 0.45 × racket_score. Whenever |contact_side_anchor| ≥ 0.35× spine length, the classifier anchors on contact ball (40%), racket (25%), prep wrist (20%), and hand ordering (15%) so cross-body follow-throughs never flip wide forehands into backhands.",
          },
        ],
      },
    ],
  },

  // 3 MATH & PHYSICS

  {
    id: "physics",
    number: "03",
    shortTitle: "Math & Physics",
    kicker: "Part 3 · Geometry, Signal Processing & Physics",
    title: "The Math, Physics & Engineering Under the Hood",
    summary:
      "Planar homography, cache-first JSON architecture, 5-rule gravity-biased Kalman tracking, audio-visual fusion, 3-cue estimated monocular 3D speed, and biomechanics.",
    sections: [
      {
        num: "01",
        heading: "Planar Homography: Flattening a skewed wall",
        intro:
          "Planar Homography is a 3×3 projective transformation matrix converting a camera's angled, trapezoidal view of the practice wall into a perfectly flat [0, 1] × [0, 1] unit square. On Frame 0 (Pass 0), clicking 4 clockwise wall corners (TL, TR, BR, BL) lets cv2.getPerspectiveTransform solve H_wall and H_wall⁻¹ in 3 seconds; yielding zero-jitter, sub-pixel geometry without overfitting a wall detector to one court.",
        formulas: [
          "[x', y', w']ᵀ = H_wall · [u, v, 1]ᵀ",
          "u_norm = x' / w'     v_norm = y' / w'",
        ],
      },
      {
        num: "02",
        heading: "Cache-first JSON architecture",
        intro:
          "Running both neural networks (the 1024×1024 stretched ball/racket detector and the imgsz=640 pose model) takes 90–330 seconds per clip on an NVIDIA GTX 1650 (4 GB VRAM), whereas all downstream tracking, physics, calibration, and biomechanics run on the CPU in under 15 seconds. Pass 1 serializes every frame's ball boxes, racket boxes, and 17 pose keypoints to cache/{clip}_detections.json so math and overlay tuning never re-runs the GPU.",
      },
      {
        num: "03",
        heading: "The Kalman, ballistic & audio tracking engine (Pass 2A)",
        intro:
          "Raw frame-by-frame detections are noisy: balls vanish in motion blur, pale wall marks mimic balls, and court bounces look like wall hits. 02_track_and_detect_events.py locks onto every rally through five chained stages:",
        bullets: [
          {
            label: "A. Pre-tracking scenery & body cleanup",
            text: "An 8×8 px static scenery bucket filter removes any bucket holding detections for ≥ 0.8 s. A physical size gate drops oversize boxes (min(w, h) > 45 px) and masks low-confidence hits within 40 px of ankles (kp 15, 16), knees (kp 13, 14), and hips/skirt (kp 11, 12).",
          },
          {
            label:
              "B. 5-Rule gravity-biased Kalman Filter (x_k = [c_x, c_y, v_x, v_y]ᵀ)",
            text: "(1) Nearest-to-prediction gating within 82 + 18 × coasted_frames px; (2) Asymmetric confidence hysteresis (conf ≥ 0.34 in [0.12W, 0.86W] to start, down to conf ≥ 0.12 to continue); (3) Gravity-biased coasting up to 0.18 s with downward +g_y; (4) 240 px rebound recovery gate snapping onto upward racket launches and resetting velocity; (5) Immediate frame-bounds termination outside 1920×1080.",
          },
          {
            label: "C. Motion-blur sizing & trajectory cleanup",
            text: "Takes minor-axis min(w, h) as true ball diameter when speed > 8 px/frame; prunes dead-end coasts and isolated 1–4 frame spatial spikes (> 85 px and > 1.45× neighbor span); applies zero-phase Savitzky-Golay smoothing (window_length=7, polyorder=2) over contiguous < 95 px segments without flattening wall-impact apexes.",
          },
          {
            label: "D. 1D Depth-proximity wave & wall-first backward tracing",
            text: "Merges standardized vertical position and apparent diameter into P(t) = z_y(t) + z_d(t), scans autocorrelation over 0.65–3.0 s to discover rally period T_rally, locks verified wall impacts first (argmin(raw_cy) in [-6, +6], wall-quad check, ≥ 65 px drop within 0.75 s), traces backward over [-0.76 s, -0.24 s] to lock stroke_frame in the strike zone, and runs gap-aware occlusion recovery whenever gaps exceed 1.52 × T_rally.",
          },
          {
            label: "E. Sub-frame parabolic timing & audio-visual fusion",
            text: "3-point parabolic interpolation estimates sub-frame turning points t*. Librosa STFT spectral flux onset detection (hop_length=256, ≈11.6 ms) fuses any acoustic transient within ±2.5 frames (55% audio + 45% visual), falling back cleanly to [VIS-ONLY] on muted clips.",
          },
        ],
        formulas: [
          "z_y(t) = (c_y(t) − μ_y) / σ_y     z_d(t) = (d(t) − μ_d) / σ_d     P(t) = z_y(t) + z_d(t)",
          "t* = k + (s_{k−1} − s_{k+1}) / [2 · (s_{k−1} − 2·s_k + s_{k+1})]",
        ],
      },
      {
        num: "04",
        heading: "Dynamic calibration & estimated monocular 3D speed (Pass 2B)",
        intro:
          "Under a pinhole camera model (d = D_ball · f / Z), depth error scales as 1/d² at a 10 px wall ball, and assuming a fixed player-to-wall distance adds ±20% speed error as the player steps in or back. 03_calibrate_and_analyze.py fuses three cues across [-6, +2] frames to estimate each stroke's relative depth scale α_i = Z_{racket,i} / Z_{racket,ref}, producing estimated 3D outbound speeds clipped to 16–115 km/h:",
        bullets: [
          {
            label: "Tilt-compensated ankle raycasting (55% weight)",
            text: "Projects planted ankle keypoints (kp 15, 16) perpendicular to the wall's bottom edge (BL → BR), canceling diagonal camera tilt during lateral movement.",
          },
          {
            label: "Vertical torso spine scaling (30% weight)",
            text: "Uses 70th-percentile vertical spine length (‖Mid_shoulder − Mid_hip‖), which scales as 1/Z and is less affected by sideways turns than horizontal shoulder width.",
          },
          {
            label: "Contact ball diameter ratio (15% weight)",
            text: "Blends in local apparent contact ball diameter ratio d_ref / d_{stroke,i}.",
          },
        ],
        formulas: [
          "d_{norm,i} = d_{stroke,i} · α_i     (D_ball = 0.067 m, --wall-dist 7.0 m)",
          "f = ΔZ_baseline / [D_ball · (1 / d_{wall,med} − 1 / d_{norm,med})]",
          "Z_wall = (D_ball · f) / d_{wall,med}     Z_{racket,i} = α_i · (D_ball · f) / d_{norm,med}",
          "ΔX_i = [(u_wall − c_x)·Z_wall − (u_racket − c_x)·Z_{racket,i}] / f",
          "ΔY_i = [(v_wall − c_y)·Z_wall − (v_racket − c_y)·Z_{racket,i}] / f",
          "v_{outbound,i} = clip([√(ΔX_i² + ΔY_i² + (Z_wall − Z_{racket,i})²) / (t*_impact − t*_stroke)] × 3.6, 16, 115)  (estimated km/h)",
        ],
      },
      {
        num: "05",
        heading: "Biomechanics & Live coaching cues",
        intro:
          "STRIDE evaluates knee flexion (15th-percentile minimum Hip–Knee–Ankle angle over a 220 ms loading window that includes contact, f_idx <= stroke_frame + 1) and contact spacing normalized by vertical spine length (|ball_x − torso_center_x| / ‖Mid_shoulder − Mid_hip‖, a measure less affected by sideways turns than 2D shoulder width).",
        formulas: [
          "θ_knee = arccos((u · v) / (‖u‖ · ‖v‖))",
          "rel_spacing_ratio = |ball_x − torso_center_x| / ‖Mid_shoulder − Mid_hip‖",
        ],
        table: {
          headers: [
            "Biomechanical Metric",
            "Threshold Condition",
            "Live Coaching Cue Generated",
          ],
          rows: [
            [
              "Knee Load (220 ms window incl. contact)",
              "θ_knee > 158°",
              '"Bend knees more in prep (stiff legs)"',
            ],
            [
              "Knee Load (220 ms window incl. contact)",
              "θ_knee ≤ 138°",
              '"Strong knee load & unit turn"',
            ],
            [
              "Spine-Normalized Spacing",
              "rel_spacing_ratio < 0.55×",
              '"Jammed close to body (create spacing)"',
            ],
            [
              "Spine-Normalized Spacing",
              "rel_spacing_ratio > 1.55×",
              '"Reaching outside base (move feet)"',
            ],
          ],
        },
      },
    ],
  },

  // 4 CODEBASE & EXECUTION

  {
    id: "codebase",
    number: "04",
    shortTitle: "Codebase",
    kicker: "Part 4 · Codebase & Execution",
    title: "GitHub Repository & .py Pipeline Breakdown",
    summary:
      "Six decoupled Python scripts passing structured JSON between stages, four output artifacts, and the one-command CLI workflow.",
    sections: [
      {
        num: "01",
        heading: "Repository",
        intro:
          "The stride-tennis repository (licensed under AGPL-3.0, matching Ultralytics YOLO) bundles the master CLI runner, modular stage scripts (src/01–src/05), reproducible requirements.txt, and curated showcase outputs (assets/sample_diagnostics.png and assets/sample_metrics.csv). Tested on 1080p @ 60 FPS input clips on an NVIDIA GTX 1650 (4 GB VRAM); heavy raw videos, .pt weights, and JSON caches are excluded via .gitignore.",
      },
      {
        num: "02",
        heading: "Pipeline breakdown",
        intro:
          "STRIDE is organized into six decoupled Python scripts. Each pass reads the structured JSON artifact written by the previous stage and outputs its own file, keeping every layer independently testable.",
        table: {
          headers: ["Script & Pass", "What Happens Inside", "Output Artifacts"],
          rows: [
            [
              "run_pipeline.py\nMaster CLI Orchestrator",
              "Executes Pass 0 through Pass 3 from a single command. Detects existing JSON caches to skip GPU inference on re-runs and exposes tuning flags (--wall-dist, --det-weights, --skip-render, --reset-wall, --rerun-cache).",
              "Orchestrates all cache/ and outputs/ files",
            ],
            [
              "src/01_setup_and_cache.py\nPass 0 & Pass 1 (Setup + GPU Perception)",
              "Pass 0: Displays Frame 0 in an OpenCV GUI for clockwise 4-corner wall selection and computes H_wall and its inverse. Pass 1: Runs stride_ball_racket_best.pt (batch=8, FP32) on frames explicitly stretched to 1024×1024 via cv2.resize (rescaling boxes back to 1920×1080), and runs yolo26s-pose.pt at imgsz=640 on the original unstretched frame.",
              "cache/{clip}_wall_quad.json\ncache/{clip}_detections.json",
            ],
            [
              "src/02_track_and_detect_events.py\nPass 2A (Tracking & Event Engine)",
              "Runs static-bucket (8×8 px) and lower-body/size filters; tracks via 5-rule gravity-biased Kalman filter with 240 px rebound recovery; applies minor-axis blur sizing, coast pruning, outlier despiking, and Savitzky-Golay smoothing; computes P(t), T_rally, wall-first backward ballistic tracing, occlusion recovery, and parabolic + Librosa audio-visual timing.",
              "cache/{clip}_tracks_and_events.json\noutputs/{clip}_diagnostics.png",
            ],
            [
              "src/03_calibrate_and_analyze.py\nPass 2B (Calibration & Biomechanics)",
              "Fuses 3-cue dynamic player depth α_i (ankle raycasting 55%, torso spine 30%, ball ratio 15%) across [-6, +2] frames; solves focal length f, stationary wall depth Z_wall, and estimated 3D outbound speed (clipped to 16–115 km/h); runs the 4-signature FH/BH classifier, 220 ms knee load window (including contact, f_idx <= stroke_frame + 1), and spine-normalized spacing cues.",
              "cache/{clip}_analysis.json\noutputs/{clip}_metrics.csv",
            ],
            [
              "src/04_render_ar_video.py\nPass 3 (1080p AR Renderer)",
              "Applies EMA (α=0.45) smoothing to 17 skeletal keypoints; renders 3D perspective wall grid (0.25 s green flash on impact), Cyan (FH) / Orange (BH) landing markers, live telemetry card, 2D homography mini-map, and speed bar chart; encodes 1080p H.264 (avc1) video with output FPS matching input FPS.",
              "outputs/{clip}_annotated.mp4",
            ],
            [
              "src/05_sample_and_finetune.py\nOffline Dataset & Training Tool",
              "--mode sample: 2 FPS sampling, auto-labeling, static mark stripping. --mode review: OpenCV annotation GUI (m jumps to missing-ball frames; left-drag ball, right-drag racket). --mode train: 80/20 split, explicitly stretches frames to 1024×1024 via cv2.resize, and fine-tunes yolo26s.pt for 45 epochs (imgsz=1024, batch=2, mosaic=0.0, amp=False).",
              "data/frames_2fps/\ndata/dataset/\nmodels/stride_ball_racket_best.pt",
            ],
          ],
        },
      },
      {
        num: "03",
        heading: "What each pipeline run produces",
        bullets: [
          {
            label: "outputs/{clip}_annotated.mp4",
            text: "Full 1080p H.264 AR video (output FPS matches input FPS; tested on 1080p @ 60 FPS clips on an NVIDIA GTX 1650, 4 GB VRAM) with EMA-smoothed skeletal overlays, 3D wall grid impact flashes, color-coded landing markers, 2D homography mini-map, live telemetry card, and shot-speed bar chart.",
          },
          {
            label: "outputs/{clip}_diagnostics.png",
            text: "3-panel scientific verification chart plotting (1) inverted vertical ball trajectory c_y(t), (2) smoothed depth-proximity wave P(t) with stroke/wall markers, and (3) autocorrelation rally-period peak T_rally.",
          },
          {
            label: "outputs/{clip}_metrics.csv",
            text: "Per-shot telemetry spreadsheet logging timestamps, flight duration, audio verification flag, stroke type, estimated 3D speed (km/h, bounded 16–115), dynamic player-to-wall distance, wall UV coordinates, knee flexion angle, spacing ratio, and coaching cue.",
          },
          {
            label: "cache/{clip}_analysis.json",
            text: "Structured calibration and biomechanical summary with solved focal length f, stationary wall depth Z_wall, dynamic depth bounds, and anthropometric spine/crouch sanity-check metrics.",
          },
        ],
      },
      {
        num: "04",
        heading: "One-command execution workflow",
        codeBlocks: [
          {
            label:
              "1. First run (4-corner wall click + GPU cache + full 1080p AR render)",
            code: `python run_pipeline.py \\
  --video data/raw_videos/sample.mp4 \\
  --wall-dist 7.0 \\
  --det-weights models/stride_ball_racket_best.pt`,
          },
          {
            label:
              "2. Fast math & biomechanics iteration (uses cached JSON, skips video render < 5s)",
            code: `python run_pipeline.py \\
  --video data/raw_videos/sample.mp4 \\
  --wall-dist 7.0 \\
  --skip-render`,
          },
        ],
      },
    ],
  },

  // 5 — MEDIA & METRICS

  {
    id: "media-metrics",
    number: "05",
    shortTitle: "Media & Metrics",
    kicker: "Part 5 · Outputs, Diagnostics & Model Metrics",
    title: "Rendered stills, diagnostics, model plots & comparison video",
    summary:
      "Additional session AR snapshot, 3-panel rally diagnostics, fine-tuned YOLO validation plots, and side-by-side raw vs. AR comparison.",
    sections: [
      {
        num: "01",
        heading: "Rendered stills, diagnostics & model evaluation",
        intro:
          "Visual results from key stages of the detection pipeline and YOLO26s model fine-tuning.",
        media: [
          {
            type: "image",
            title: "Snapshot",
            caption:
              "Frame capture from a second rendered wall-practice session showing the calibrated 1080p AR HUD, 3D wall grid, 17-keypoint skeletal overlay, and live shot telemetry.",
            src: "/assets/stride/sample1.jpg",
          },
          {
            type: "image",
            title: "3-Panel rally & tracking diagnostics",
            caption:
              "Inverted vertical ball trajectory c_y(t), smoothed 1D depth-proximity wave P(t) with stroke and wall-impact markers, and autocorrelation rally-period peak T_rally from Pass 2A.",
            src: "/assets/stride/sample2_diagnostics.png",
          },
          {
            type: "image",
            title: "Validation batch predictions (val_batch2_pred)",
            caption:
              "Fine-tuned stride_ball_racket_best.pt detections on held-out 1024×1024 stretched validation frames, recovering small motion-blurred tennis balls and rackets.",
            src: "/assets/stride/val_batch2_pred.jpg",
          },
          {
            type: "image",
            title: "Precision-Recall curve (BoxPR_curve)",
            caption:
              "Achieves 0.945 mAP50 (0.762 mAP50-95, 97.5% precision, 94.7% recall) for tennis-ball and 0.832 mAP50 (93.6% precision, 78.9% recall) for tennis-racket on my own-clip validation split.",
            src: "/assets/stride/BoxPR_curve.png",
          },
          {
            type: "image",
            title: "45-Epoch training & validation curves (results)",
            caption:
              "Box, classification, and DFL loss convergence alongside precision, recall, and mAP progression across 45 epochs (1024×1024 stretched via cv2.resize, mosaic=0.0, FP32 on an NVIDIA GTX 1650).",
            src: "/assets/stride/results.png",
          },
        ],
      },
      {
        num: "02",
        heading: "Side-by-side comparison video",
        intro:
          "Raw monocular footage compared directly against the calibrated 1080p AR pipeline output.",
        media: [
          {
            type: "video",
            title: "Side-by-side pipeline comparison (Raw vs. AR HUD)",
            caption:
              "Direct comparison between the raw input clip and the calibrated 1080p AR overlay, ball tracking ribbon, wall impact flashes, and live biomechanics telemetry.",
            src: "/videos/sample2_comparison_sbs_web.mp4",
            poster: null,
          },
        ],
      },
    ],
  },
];
