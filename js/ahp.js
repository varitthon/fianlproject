class AHP {
  constructor(matrix){
    this.matrix = matrix;
    this.n = matrix.length;
  }

  getPriorityVector(){
    const n = this.n;
    let v = Array(n).fill(1);

    const normalize = vec => {
      const sum = vec.reduce((a,b)=>a+b,0);
      if (sum === 0) return vec;
      return vec.map(x=>x/sum);
    };

    v = normalize(v);

    for(let iter=0; iter<300; iter++){
      let w = Array(n).fill(0);
      for(let i=0;i<n;i++){
        for(let j=0;j<n;j++){
          w[i]+=this.matrix[i][j]*v[j];
        }
      }
      const wNorm = normalize(w);
      // check convergence
      let diff = 0;
      for(let i=0;i<n;i++) diff = Math.max(diff, Math.abs(wNorm[i]-v[i]));
      v = wNorm;
      if(diff < 1e-10) break;
    }

    return v;
  }

  getConsistencyRatio(){
    const w = this.getPriorityVector();
    const n = this.n;

    if(n <= 1) return 0;

    let Aw = Array(n).fill(0);
    for(let i=0;i<n;i++){
      for(let j=0;j<n;j++){
        Aw[i]+=this.matrix[i][j]*w[j];
      }
    }

    let lambdaMax = 0;
    for(let i=0;i<n;i++){
      lambdaMax += Aw[i]/w[i];
    }
    lambdaMax /= n;

    const CI = (lambdaMax-n)/(n-1);

    // BUG FIX: RI table ครบถึง n=15 (เดิมมีแค่ถึง n=9)
    const RI = {1:0.00,2:0.00,3:0.58,4:0.90,5:1.12,6:1.24,7:1.32,8:1.41,9:1.45,10:1.49,11:1.51,12:1.48,13:1.56,14:1.57,15:1.59};

    const ri = (RI[n] !== undefined) ? RI[n] : 1.59;
    if(ri === 0) return 0;

    const CR = CI / ri;

    return CR;
  }
}

window.AHP = AHP;
